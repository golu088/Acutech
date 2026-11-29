import { hookstate, useHookstate } from "@hookstate/core";
import { devtools } from "@hookstate/devtools";
import { v4 as uuidv4 } from "uuid";
import { IDoctorIDS } from "./IDms_components_details";
import {
  INumericClubList,
  INumericGroupList,
  ISpecialInstruction,
} from "./Idms_components_master";
import { IGridFieldData } from "./IDms_test_type_echo";
import { ITabularData } from "./IDms_tabular_test_type_seg";
import {
  IDataCultureLine,
  IDefaultValue,
} from "../dms_test_components_culture_form/IDms_test_components_culture_section";
import {
  IAdditionalFieldCom1,
  IHorizontalData,
  INumericTextData,
} from "./INumeric_text";
import { IMammogram_table, IMammographyData } from "./IMammography_type";

export interface IGroupTypeList {
  header_reference_id?: string;
  test_component_reference_id?: string | number;
  line_reference_id?: string | undefined;
  txt_sequence_no?: string | number | null;
  txt_line_code?: number | string;
  txt_display_name?: string;
  txt_print_name?: string;
  txt_short_name?: number | string;
  txt_item_icon_path?: string;
  swt_status?: boolean;
  ddl_uom?: string | number | null;
}
export interface IGroupType {
  test_age_gender_segment_id?: number | null;
  isValid?: boolean;
  reference_id?: string;
  txt_caption?: string;
  ddl_gender_codes?: string;
  txt_age_from?: string;
  ddl_age_from_stream?: string;
  txt_age_to?: string;
  ddl_age_to_stream?: string;
  group_type_list?: IGroupTypeList[];
}
interface IMultipleGroupTypeList {
  reference_id?: string;
  ddl_uom?: string;
  txt_caption?: string;
  txt_sequence_no?: string | number | null;
  swt_status?: boolean;
  swt_special_instruction?: boolean;
  txt_special_instruction?: string;
  swt_show_special_instruction?: boolean;
  txt_show_special_instruction_on_result?: string;
  ddl_gender_codes?: string;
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
  swt_print_special_instruction_abnormal?: boolean;
  swt_print_on_report_abnormal?: boolean;
  swt_view_on_test_result_entry_abnormal?: boolean;
  txt_special_instruction_label_abnormal?: string;
  txt_description_normal?: string;
  txt_description_abnormal?: string;
  multiple_group_type?: [
    {
      header_reference_id: string;
      test_component_reference_id: string | number;
      line_reference_id: string | undefined;
      txt_sequence_no_list: string | number | null;
      txt_test_display_name: string;
      txt_test_methodology_name: string;
      atc_test_component_id: string | number | null;
      // group_type_line_id: number;
      swt_status: boolean;
      group_type_header_id?: number;
      group_type_line_id?: number;
    }
  ];
}
interface INumeric_Details_Data_list {
  isValid?: boolean;
  reference_id: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  ddl_gender_codes: string;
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
}

export interface IMRIData {
  ck_free_text?: string;
  swt_is_image_upload?: boolean;
  txt_caption?: string;
  ddl_gender_codes?: string[];
  swt_header?: boolean;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_result_type?: string;
  isValidated?: boolean;
  additionalFieldList?: IAdditionalFieldCom[];
  special_instruction_sequence_no?: number;
  swt_special_instruction?: boolean;
  txt_special_instruction?: string;
  swt_show_special_instruction?: boolean;
  txt_show_special_instruction_on_result?: string;
  swt_print_special_instruction_normal?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  txt_special_instruction_label_normal?: string;
  txt_description_normal?: string;
  swt_is_save_tamplate?: boolean;
}
export interface IXrayData {
  ck_free_text?: string;
  swt_is_image_upload: boolean;
  txt_caption?: string;
  ddl_gender_codes?: string[];
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from: string;
  txt_age_to: string;
  ddl_result_type?: string;
  isValidated?: boolean;
  additionalFieldList?: IAdditionalFieldCom[];
  swt_header: boolean;
  special_instruction_sequence_no: number;
  swt_special_instruction: boolean;
  txt_special_instruction: string;
  swt_show_special_instruction: boolean;
  txt_show_special_instruction_on_result: string;
  swt_print_special_instruction_normal: boolean;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  txt_special_instruction_label_normal: string;
  txt_description_normal: string;
  swt_is_save_tamplate: boolean;
}
interface INumericClubArray {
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
interface INumericGroupArray {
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
export interface INumericClubStore {
  isValid?: boolean;
  test_group_club_id?: number | null | undefined;
  test_component_group_club_reference_id?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_caption?: string;
  ddl_gender_codes?: string;
  txt_age_to?: string;
  txt_age_from?: string;
  swt_instruction?: boolean;
  tgl_btn_note_type?: string;
  swt_print_special_instruction_normal?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  txt_special_instruction_label_normal?: string;
  swt_print_special_instruction_abnormal?: boolean;
  swt_print_on_report_abnormal?: boolean;
  swt_view_on_test_result_entry_abnormal?: boolean;
  txt_special_instruction_label_abnormal?: string;
  txt_description_normal?: string;
  txt_description_abnormal?: string;
  numeric_club: INumericClubArray[];
}
export interface INumericGroupStore {
  test_component_group_id?: number | null | undefined;
  test_component_group_reference_id?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_caption?: string;
  ddl_gender_codes?: string;
  txt_age_to?: string;
  txt_age_from?: string;
  swt_instruction?: boolean;
  tgl_btn_note_type?: string;
  swt_print_special_instruction_normal?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  txt_special_instruction_label_normal?: string;
  swt_print_special_instruction_abnormal?: boolean;
  swt_print_on_report_abnormal?: boolean;
  swt_view_on_test_result_entry_abnormal?: boolean;
  txt_special_instruction_label_abnormal?: string;
  txt_description_normal?: string;
  txt_description_abnormal?: string;
  numeric_group: INumericGroupArray[];
}

interface ICell {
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
}

export interface ICellData {
  id: number;
  cells: ICell;
}

export interface IEchoData {
  reference_id: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  ddl_gender_codes: string[];
  txt_age_to: string | number;
  txt_age_from: string | number;
  atc_doctor_ids: IDoctorIDS[];
  ddl_impression: string;
  txt_pap: string;
  ck_impression: string;
  swt_measurement_table_image_uploader: boolean;
  txt_no_of_rows_measurement_table: string;
  txt_no_of_columns_measurement_table: string;
  txt_table_caption_measurement_table: string;
  txt_seq_no_measurement_table: number | null;
  measurement_table: IGridFieldData[];
  swt_value_table_image_uploader: boolean;
  txt_table_caption_value_table: string;
  txt_no_of_rows_value_table: string;
  txt_no_of_columns_value_table: string;
  txt_seq_no_value_table: number | null;

  value_table: IGridFieldData[];
  swt_summary_table_image_uploader: boolean;
  txt_table_caption_summary_table: string;
  txt_no_of_rows_summary_table: string;
  txt_no_of_columns_summary_table: string;
  txt_seq_no_summary_table: number | null;
  summary_table: IGridFieldData[];
}

// Satendra Interface============================================
interface IAdditionalFieldCom {
  field_number: number;
  code: string;
  value: string;
  label: string;
  seq_num: number;
  status?: boolean;
  swt_status?: boolean;
}
export interface IXray_MRI {
  swt_header?: boolean;
  ck_free_text?: string;
  swt_is_image_upload?: boolean;
  txt_caption?: string;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_result_type?: string;
  isValidated?: boolean;
  additionalFieldList?: IAdditionalFieldCom[];
  special_instruction_sequence_no?: number;
  swt_special_instruction?: boolean;
  txt_special_instruction?: string;
  swt_show_special_instruction?: boolean;
  txt_show_special_instruction_on_result?: string;
  swt_print_special_instruction_normal?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  txt_special_instruction_label_normal?: string;
  txt_description_normal?: string;
  swt_is_save_tamplate?: boolean;
  swt_status?: boolean;
}

type Itype = {
  test_component_code: string;
  item_id: number | null | undefined;
  test_component_id: number | null | undefined;
  test_component_print_name: string;
};
export interface ICultureTest {
  title?: [
    {
      label: string;
      value: string;
    }
  ];
  txt_description?: string;
  txt_caption?: string;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  txt_code?: number | string;
  atc_test_component?: Itype;
  test_component_id: number | null | undefined;
  swt_is_colony_count?: boolean;
  txt_colony_count_label?: string;
  txt_colony_count_default_value?: string;
  swt_is_gram_strain?: boolean;
  txt_gram_strain_label?: string;
  ddl_gram_stain_default_value?: string;
  swt_is_organism?: boolean;
  txt_organism_isolated_label?: string;
  ddl_organism_default_value?: string;
  swt_is_solid_media?: boolean;
  txt_solid_media_label?: String;
  ddl_solid_media_default_value?: string;
  swt_is_liquid_media?: boolean;
  ddl_liquid_media_default_value?: string;
  txt_liquid_media_label?: string;
  swt_culture_type?: boolean;
  ddl_max_count?: number | string | null;
  swt_is_report_type?: boolean;
  txt_report_type_label?: string;
  report_type_default_value?: string;
  swt_status?: boolean;
  json_culture_test_lines: IDataCultureLine[] | undefined;
}
export interface IUSGStore {
  usg_reference_id: string;
  special_instruction_seq_num: number | null;
  txt_caption: string;
  ddl_gender_codes: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_age_from: string;
  txt_age_to: string;
  ddl_result_type: string;
  swt_is_image_upload: boolean;
  ck_free_text: string;
  swt_is_save_template: boolean;
  additionalFieldList: IAdditionalFieldCom[];
}

export interface ICtScanStore {
  ctscan_reference_id?: string;
  special_instruction_seq_num?: number | null;
  txt_caption?: string;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_result_type?: string;
  swt_is_image_upload?: boolean;
  ck_free_text?: string;
  swt_is_save_template?: boolean;
  additionalFieldList?: IAdditionalFieldCom[];
}

export interface ITextStore {
  text_reference_id: string;
  special_instruction_seq_num?: number | null;
  txt_caption: string;
  ddl_gender_codes: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_age_from: string;
  txt_age_to: string;
  ddl_result_type: string;
  swt_is_image_upload: boolean;
  ck_free_text: string;
  swt_is_save_template: boolean;
  additionalFieldList: IAdditionalFieldCom[];
}
export interface IMulTypeData {
  header_reference_id: string;
  test_component_reference_id: string | number;
  line_reference_id: string | undefined;
  txt_sequence_no_list: string | number | null;
  txt_test_display_name: string;
  txt_test_methodology_name: string;
  atc_test_component_id: string | number | null;
  // group_type_line_id: number;
  swt_status: boolean;
  group_type_header_id?: number;
  group_type_line_id?: number;
}
// !---
const storeDefault = {
  numericDetailsList: [
    // {
    //   reference_id: uuidv4(),
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   txt_low_value: "",
    //   txt_high_value: "",
    //   ddl_reporting_uom: "",
    //   txt_range_label: "reference range",
    //   ddl_range_label_alignment: "",
    //   swt_status: true,
    //   dt_active_from: "",
    //   dt_active_to: "",
    //   ddl_high_value_start_option: "",
    //   ddl_high_value_end_option: "",
    //   ddl_low_value_start_option: "",
    //   ddl_low_value_end_option: "",
    // },
    // {
    //   reference_id: uuidv4(),
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   txt_low_value: "",
    //   txt_high_value: "",
    //   ddl_reporting_uom: "",
    //   txt_range_label: "reference range",
    //   ddl_range_label_alignment: "",
    //   swt_status: true,
    //   dt_active_from: "",
    //   dt_active_to: "",
    //   ddl_high_value_start_option: "",
    //   ddl_high_value_end_option: "",
    //   ddl_low_value_start_option: "",
    //   ddl_low_value_end_option: "",
    // },
  ] as INumeric_Details_Data_list[],
  numericClubList: [
    // {
    //   test_component_group_club_reference_id: uuidv4(),
    //   test_group_club_id: 0,
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   numeric_club: [],
    // },
    // {
    //   test_component_group_club_reference_id: uuidv4(),
    //   test_group_club_id: 0,
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   numeric_club: [],
    // },
  ] as INumericClubStore[],
  numericGroupList: [
    // {
    //   test_component_group_reference_id: uuidv4(),
    //   test_component_group_id: 0,
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   numeric_group: [],
    // },
    // {
    //   test_component_group_reference_id: uuidv4(),
    //   test_component_group_id: 0,
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   numeric_group: [],
    // },
  ] as INumericGroupStore[],
  specialInstructionData: [
    {
      swt_instruction: false,
      tgl_btn_note_type: "textbox",
      swt_print_special_instruction_normal: false,
      swt_print_on_report_normal: false,
      swt_view_on_test_result_entry_normal: true,
      txt_special_instruction_label_normal: "Description",
      swt_print_special_instruction_abnormal: false,
      swt_print_on_report_abnormal: false,
      swt_view_on_test_result_entry_abnormal: true,
      txt_special_instruction_label_abnormal: "Description",
      txt_description_normal: "",
      txt_description_abnormal: "",
      swt_show_remarks: false,
      tgl_btn_note_type_remarks: "textbox",
      txt_remarks_label: "Remarks",
    },
    {
      swt_instruction: false,
      tgl_btn_note_type: "textbox",
      swt_print_special_instruction_normal: false,
      swt_print_on_report_normal: false,
      swt_view_on_test_result_entry_normal: true,
      txt_special_instruction_label_normal: "Description",
      swt_print_special_instruction_abnormal: false,
      swt_print_on_report_abnormal: false,
      swt_view_on_test_result_entry_abnormal: true,
      txt_special_instruction_label_abnormal: "Description",
      txt_description_normal: "",
      txt_description_abnormal: "",
      swt_show_remarks: false,
      tgl_btn_note_type_remarks: "textbox",
      txt_remarks_label: "Remarks",
    },
  ] as ISpecialInstruction[],
  numericTextDataList: [
    // {
    //   reference_id: uuidv4(),
    //   numerictext_header_id: 0,
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   tgl_button_numeric_text: "horizontal",
    //   horizontal_data: [],
    //   additionalFieldList: [],
    // },
    // {
    //   reference_id: uuidv4(),
    //   numerictext_header_id: 0,
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   tgl_button_numeric_text: "horizontal",
    //   horizontal_data: [],
    //   additionalFieldList: [],
    // },
  ] as INumericTextData[],
  echoTypeDataList: [
    {
      reference_id: uuidv4(),
      ddl_age_from_stream: "Year(s)",
      ddl_age_to_stream: "Year(s)",
      txt_caption: "Patient Information Report",
      ddl_gender_codes: ["Male"],
      txt_age_to: 5,
      txt_age_from: 1,
      atc_doctor_ids: [
        { doctor_id: 0, doctor_code: "papp", doctor_name: "Dr. Mittal" },
      ],
      ddl_impression: "Positive",
      txt_pap: "10.5",
      ck_impression: "Detailed analysis completed",

      swt_measurement_table_image_uploader: true,
      txt_no_of_rows_measurement_table: "1",
      txt_no_of_columns_measurement_table: "1",
      txt_table_caption_measurement_table: "Measurement Data",
      txt_seq_no_measurement_table: 1,
      measurement_table: [
        {
          reference_id: uuidv4(),
          series_no: 1,
          row_position: 0,
          column_position: 0,
          is_editable: false,
          column_value: "Value",
          font_style: "crRegular",
          prefix: null,
          field_type: "",
          is_required: false,
          is_numeric: false,
          suffix: null,
        },
      ],

      swt_value_table_image_uploader: true,
      txt_table_caption_value_table: "Value Data",
      txt_no_of_rows_value_table: "1",
      txt_no_of_columns_value_table: "1",
      txt_seq_no_value_table: 3,

      value_table: [
        {
          reference_id: uuidv4(),
          series_no: 1,
          row_position: 0,
          column_position: 0,
          is_editable: false,
          column_value: "Value",
          font_style: "crRegular",
          prefix: null,
          field_type: "",
          is_required: false,
          is_numeric: false,
          suffix: null,
        },
      ],

      swt_summary_table_image_uploader: false,
      txt_table_caption_summary_table: "Summary Overview",
      txt_no_of_rows_summary_table: "1",
      txt_no_of_columns_summary_table: "1",
      txt_seq_no_summary_table: 2,
      summary_table: [
        {
          reference_id: uuidv4(),
          series_no: 1,
          row_position: 0,
          column_position: 0,
          is_editable: false,
          column_value: "Value",
          font_style: "crRegular",
          prefix: null,
          field_type: "",
          is_required: false,
          is_numeric: false,
          suffix: null,
        },
      ],
    },
  ] as IEchoData[],
  tabularDataList: [
    {
      tabular_reference_id: uuidv4(),
      tabular_header_id: null,
      txt_caption: "Adult",
      test_component_id: null,
      txt_tabular_code: "C-001",
      txt_set_of: "2",
      txt_table_caption: "DRUG SCREENING",
      txt_no_of_rows: "2",
      txt_no_of_columns: "1",
      ddl_gender_codes: "MALE",
      txt_age_from: "18",
      txt_age_to: "100",
      ddl_age_from_stream: "Year(s)",

      ddl_age_to_stream: "Year(s)",

      swt_status: true,
      tabular_lines: [
        {
          reference_id: uuidv4(),
          tabular_header_id: null,
          tabular_line_id: null,
          series_no: null,
          row_position: 0,
          column_position: 0,
          is_editable: false,
          column_name: "col_0 rows_0",
          column_value: "",
          font_style: "crRegular",
          status: true,
        },
        {
          reference_id: uuidv4(),
          tabular_header_id: null,
          tabular_line_id: null,
          series_no: null,
          row_position: 1,
          column_position: 0,
          is_editable: false,
          column_name: "col_0 rows_1",
          column_value: "",
          font_style: "crRegular",
          status: true,
        },
      ],
    },
    {
      tabular_reference_id: uuidv4(),
      tabular_header_id: null,
      txt_caption: "Child",
      test_component_id: null,
      txt_tabular_code: "C-001",
      txt_set_of: "2",
      txt_table_caption: "DRUG SCREENING",
      txt_no_of_rows: "0",
      txt_no_of_columns: "0",
      ddl_gender_codes: "MALE",
      txt_age_from: "0",
      txt_age_to: "17",
      ddl_age_from_stream: "Year(s)",

      ddl_age_to_stream: "Year(s)",

      swt_status: true,
      tabular_lines: [],
    },
  ] as ITabularData[],
  groupTypeList: [
    // {
    //   reference_id: uuidv4(),
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   txt_age_from: "18",
    //   ddl_age_from_stream: "Year(s)",
    //   txt_age_to: "100",
    //   ddl_age_to_stream: "Year(s)",
    //   group_type_list: [],
    // },
    // {
    //   reference_id: uuidv4(),
    //   txt_caption: "Child",
    //   ddl_gender_codes: ["MALE"],
    //   txt_age_from: "0",
    //   ddl_age_from_stream: "Year(s)",
    //   txt_age_to: "17",
    //   ddl_age_to_stream: "Year(s)",
    //   group_type_list: [],
    // },
  ] as IGroupType[],
  multipleGroupTypeDataList: ([
    // {
    //   reference_id: uuidv4(),
    //   ddl_uom: "unit",
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   txt_age_from: "18",
    //   ddl_age_from_stream: "Year(s)",
    //   txt_age_to: "100",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_sequence_no: "",
    //   swt_special_instruction: true,
    //   txt_special_instruction: "",
    //   swt_show_special_instruction: true,
    //   txt_show_special_instruction_on_result: "",
    //   swt_instruction: true,
    //   tgl_btn_note_type: "editor",
    //   swt_print_special_instruction_normal: false,
    //   swt_print_on_report_normal: true,
    //   swt_view_on_test_result_entry_normal: true,
    //   txt_special_instruction_label_normal: "Description",
    //   txt_description_normal: "group Data",
    //   multiple_group_type: [],
    // },
    // {
    //   reference_id: uuidv4(),
    //   ddl_uom: "unit",
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   txt_age_from: "0",
    //   ddl_age_from_stream: "Year(s)",
    //   txt_age_to: "17",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_sequence_no: "",
    //   swt_special_instruction: true,
    //   txt_special_instruction: "",
    //   swt_show_special_instruction: true,
    //   txt_show_special_instruction_on_result: "",
    //   swt_instruction: true,
    //   tgl_btn_note_type: "editor",
    //   swt_print_special_instruction_normal: false,
    //   swt_print_on_report_normal: true,
    //   swt_view_on_test_result_entry_normal: true,
    //   txt_special_instruction_label_normal: "Description",
    //   txt_description_normal: "group Data",
    //   multiple_group_type: [],
    // },
  ] as unknown) as IMultipleGroupTypeList[],
  // Sakshi ----------------------------
  mammographyDetailList: [
    {
      reference_id: uuidv4(),
      mammography_header_id: 0,
      txt_caption: "Female",
      ddl_gender_codes: "FEMALE",
      ddl_age_from_stream: "Year(s)",
      ddl_age_to_stream: "Year(s)",
      txt_age_from: "1",
      txt_age_to: "18",
      ddl_direction: "",
      swt_mammogram_tabel_image_uploader: true,
      txt_clinical: "",
      txt_breast_composition: "",
      ck_impression: "",
      txt_technique: "",
      txt_breast_issue: "",
      ddl_direction_level: "Header",
      mammogram_table: [
        {
          header_reference_id: "",
          mammography_header_id: 0,
          mammography_line_id: 0,
          id: "",
          show_direction: true,
          field: [],
          value: [],
          parent_index: 0,
        },
      ],
    },
  ] as IMammographyData[],
  //=======================================

  //Satendra============================================================
  XRay: [
    // {
    //   ck_free_text: "",
    //   swt_is_image_upload: false,
    //   special_instruction_sequence_no: 1,
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: "Male",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "1",
    //   txt_age_to: "2",
    //   ddl_result_type: "Free Text",
    //   swt_is_save_tamplate: false,
    //   additionalFieldList: [
    //     {
    //       code: "ADDITIONAL_1",
    //       value: "",
    //       label: "Additional 1",
    //       seq_num: 0,
    //       field_number: 1,
    //     },
    //   ],
    // },
    // {
    //   swt_is_image_upload: false,
    //   ck_free_text: "",
    //   special_instruction_sequence_no: 1,
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: "Female",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "11",
    //   txt_age_to: "21",
    //   ddl_result_type: "Free Text",
    //   swt_is_save_tamplate: false,
    //   additionalFieldList: [
    //     {
    //       code: "ADDITIONAL_1",
    //       value: "",
    //       label: "Additional 1",
    //       seq_num: 0,
    //       swt_status: true,
    //       field_number: 1,
    //     },
    //   ],
    // },
  ] as IXray_MRI[],
  CultureTest: ([
    // {
    //   title: [{
    //     label: "sequence no title 1",
    //     value: "title 1",
    //   }],
    //   txt_caption: "Adult",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   swt_special_instruction: true,
    //   txt_special_instruction: "",
    //   swt_show_special_instruction: true,
    //   txt_show_special_instruction_on_result: "",
    //   swt_print_special_instruction_normal: true,
    //   swt_print_on_report_normal: true,
    //   swt_view_on_test_result_entry_normal: true,
    //   txt_special_instruction_label_normal: "Description",
    //   txt_description_normal: "dummy data",
    //   culture_code: "",
    //   swt_is_colony_count: false,
    //   txt_colony_count_default_value: "",
    //   txt_colony_count_label: "",
    //   swt_is_gram_strain: false,
    //   ddl_gram_stain_default_value: "",
    //   txt_gram_strain_label: "",
    //   swt_is_organism: false,
    //   ddl_organism_default_value: "",
    //   txt_organism_isolated_label: "",
    //   swt_is_solid_media: false,
    //   ddl_solid_media_default_value: "",
    //   txt_solid_media_label: "",
    //   swt_is_liquid_media: false,
    //   ddl_liquid_media_default_value: "",
    //   txt_liquid_media_label: "",
    //   swt_is_report_type: false,
    //   report_type_default_value: "",
    //   txt_report_type_label: "",
    //   swt_culture_type: true,
    //   txt_special_instructions: " ",
    //   txt_code: "",
    //   ddl_max_count: 1,
    //   swt_status: true,
    //   txt_description: "",
    //   test_component_id: undefined,
    //   status: false,
    //   max_result_count: 1,
    // },
    // {
    //   title: [{
    //     label: "sequence no title 1",
    //     value: "title 1",
    //   }],
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   swt_special_instruction: true,
    //   txt_special_instruction: "",
    //   swt_show_special_instruction: true,
    //   txt_show_special_instruction_on_result: "",
    //   swt_print_special_instruction_normal: true,
    //   swt_print_on_report_normal: true,
    //   swt_view_on_test_result_entry_normal: true,
    //   txt_special_instruction_label_normal: "Description",
    //   txt_description_normal: "dummy data",
    //   culture_code: "",
    //   swt_is_colony_count: false,
    //   txt_colony_count_default_value: "",
    //   txt_colony_count_label: "",
    //   swt_is_gram_strain: false,
    //   ddl_gram_stain_default_value: "",
    //   txt_gram_strain_label: "",
    //   swt_is_organism: false,
    //   ddl_organism_default_value: "",
    //   txt_organism_isolated_label: "",
    //   swt_is_solid_media: false,
    //   ddl_solid_media_default_value: "",
    //   txt_solid_media_label: "",
    //   swt_is_liquid_media: false,
    //   ddl_liquid_media_default_value: "",
    //   txt_liquid_media_label: "",
    //   swt_is_report_type: false,
    //   report_type_default_value: "",
    //   txt_report_type_label: "",
    //   swt_culture_type: true,
    //   txt_special_instructions: " ",
    //   txt_code: "",
    //   ddl_max_count: 1,
    //   swt_status: true,
    //   txt_description: "",
    //   test_component_id: undefined,
    //   status: false,
    //   max_result_count: 1,
    // },
  ] as unknown) as ICultureTest[],
  MRI: ([
    // {
    //   swt_is_image_upload: false,
    //   ck_free_text: "",
    //   special_instruction_sequence_no: 1,
    //   txt_caption: "Adult",
    //   ddl_gender_codes: ["MALE"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "18",
    //   txt_age_to: "100",
    //   ddl_result_type: "Free Text",
    //   swt_is_save_tamplate: false,
    //   additionalFieldList: [
    //     {
    //       code: "ADDITIONAL_1",
    //       value: "",
    //       label: "Additional 1",
    //       seq_num: 0,
    //       field_number: 1,
    //     },
    //   ],
    // },
    // {
    //   swt_is_image_upload: false,
    //   ck_free_text: "",
    //   special_instruction_sequence_no: 1,
    //   txt_caption: "Child",
    //   ddl_gender_codes: "MALE",
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "0",
    //   txt_age_to: "17",
    //   ddl_result_type: "Free Text",
    //   swt_is_save_tamplate: false,
    //   additionalFieldList: [
    //     {
    //       code: "ADDITIONAL_1",
    //       value: "",
    //       label: "Additional 1",
    //       seq_num: 0,
    //       swt_status: true,
    //       field_number: 1,
    //     },
    //   ],
    // },
  ] as unknown) as IXray_MRI[],

  //===========================================================

  //!puspanjali-------
  USG: [
    // {
    //   usg_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "1",
    //   txt_age_to: "2",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
    // {
    //   usg_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male", "Female"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "75687",
    //   txt_age_to: "675",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl No",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
  ] as IUSGStore[],
  CtScan: ([
    // {
    //   ctscan_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male", "Female"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "1",
    //   txt_age_to: "2",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl No",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
    // {
    //   ctscan_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "1234",
    //   txt_age_to: "22342",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl No",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
  ] as unknown) as ICtScanStore[],
  TEXT: [
    // {
    //   text_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "1",
    //   txt_age_to: "2",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
    // {
    //   text_reference_id: uuidv4(),
    //   txt_caption: "ALL GENDERS",
    //   ddl_gender_codes: ["Male", "Female"],
    //   ddl_age_from_stream: "Year(s)",
    //   ddl_age_to_stream: "Year(s)",
    //   txt_age_from: "75687",
    //   txt_age_to: "675",
    //   ddl_result_type: "FREETEXT",
    //   swt_is_image_upload: true,
    //   ck_free_text: "",
    //   swt_is_save_template: true,
    //   additionalFieldList: [
    //     {
    //       code: "Sl",
    //       field_number: 1,
    //       label: "Sl No",
    //       seq_num: 4,
    //       status: true,
    //       value: "",
    //     },
    //   ],
    // },
  ] as ITextStore[],

  // !----
};

const intitialstate = hookstate(storeDefault, devtools({ key: "settings" }));

export const useComponentMasterSection = () => {
  const state = useHookstate(intitialstate);
  return {
    clearStoreAll: async () => {
      state.set({
        groupTypeList: [
          // {
          //   reference_id: uuidv4(),
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   txt_age_from: "18",
          //   ddl_age_from_stream: "Year(s)",
          //   txt_age_to: "100",
          //   ddl_age_to_stream: "Year(s)",
          //   group_type_list: [],
          // },
          // {
          //   reference_id: uuidv4(),
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   txt_age_from: "0",
          //   ddl_age_from_stream: "Year(s)",
          //   txt_age_to: "17",
          //   ddl_age_to_stream: "Year(s)",
          //   group_type_list: [],
          // },
        ],
        multipleGroupTypeDataList: [
          // {
          //   reference_id: uuidv4(),
          //   ddl_uom: "unit",
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   txt_age_from: "18",
          //   ddl_age_from_stream: "Year(s)",
          //   txt_age_to: "100",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_sequence_no: "",
          //   swt_special_instruction: true,
          //   txt_special_instruction: "",
          //   swt_show_special_instruction: true,
          //   txt_show_special_instruction_on_result: "",
          //   swt_instruction: true,
          //   tgl_btn_note_type: "editor",
          //   swt_print_special_instruction_normal: false,
          //   swt_print_on_report_normal: true,
          //   swt_view_on_test_result_entry_normal: true,
          //   txt_special_instruction_label_normal: "Description",
          //   txt_description_normal: "group Data",
          //   multiple_group_type: [],
          // },
          // {
          //   reference_id: uuidv4(),
          //   ddl_uom: "unit",
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   txt_age_from: "0",
          //   ddl_age_from_stream: "Year(s)",
          //   txt_age_to: "17",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_sequence_no: "",
          //   swt_special_instruction: true,
          //   txt_special_instruction: "",
          //   swt_show_special_instruction: true,
          //   txt_show_special_instruction_on_result: "",
          //   swt_instruction: true,
          //   tgl_btn_note_type: "editor",
          //   swt_print_special_instruction_normal: false,
          //   swt_print_on_report_normal: true,
          //   swt_view_on_test_result_entry_normal: true,
          //   txt_special_instruction_label_normal: "Description",
          //   txt_description_normal: "group Data",
          //   multiple_group_type: [],
          // },
        ],
        numericDetailsList: [
          // {
          //   reference_id: uuidv4(),
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   txt_low_value: "",
          //   txt_high_value: "",
          //   ddl_reporting_uom: "",
          //   txt_range_label: "reference range",
          //   ddl_range_label_alignment: "",
          //   swt_status: true,
          //   dt_active_from: "",
          //   dt_active_to: "",
          //   ddl_high_value_start_option: "",
          //   ddl_high_value_end_option: "",
          //   ddl_low_value_start_option: "",
          //   ddl_low_value_end_option: "",
          // },
          // {
          //   reference_id: uuidv4(),
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   txt_low_value: "",
          //   txt_high_value: "",
          //   ddl_reporting_uom: "",
          //   txt_range_label: "",
          //   ddl_range_label_alignment: "",
          //   swt_status: true,
          //   dt_active_from: "",
          //   dt_active_to: "",
          //   ddl_high_value_start_option: "",
          //   ddl_high_value_end_option: "",
          //   ddl_low_value_start_option: "",
          //   ddl_low_value_end_option: "",
          // },
        ],
        numericClubList: [
          // {
          //   test_component_group_club_reference_id: uuidv4(),
          //   test_group_club_id: 0,
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   numeric_club: [],
          // },
          // {
          //   test_component_group_club_reference_id: uuidv4(),
          //   test_group_club_id: 0,
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   numeric_club: [],
          // },
        ],
        numericGroupList: [
          // {
          //   test_component_group_reference_id: uuidv4(),
          //   test_component_group_id: 0,
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   numeric_group: [],
          // },
          // {
          //   test_component_group_reference_id: uuidv4(),
          //   test_component_group_id: 0,
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   numeric_group: [],
          // },
        ],
        specialInstructionData: [
          {
            swt_instruction: false,
            tgl_btn_note_type: "textbox",
            swt_print_special_instruction_normal: false,
            swt_print_on_report_normal: false,
            swt_view_on_test_result_entry_normal: true,
            txt_special_instruction_label_normal: "Description",
            swt_print_special_instruction_abnormal: false,
            swt_print_on_report_abnormal: false,
            swt_view_on_test_result_entry_abnormal: true,
            txt_special_instruction_label_abnormal: "Description",
            txt_description_normal: "",
            txt_description_abnormal: "",
            swt_show_remarks: false,
            tgl_btn_note_type_remarks: "textbox",
            txt_remarks_label: "Remarks",
          },
          {
            swt_instruction: false,
            tgl_btn_note_type: "textbox",
            swt_print_special_instruction_normal: false,
            swt_print_on_report_normal: false,
            swt_view_on_test_result_entry_normal: true,
            txt_special_instruction_label_normal: "Description",
            swt_print_special_instruction_abnormal: false,
            swt_print_on_report_abnormal: false,
            swt_view_on_test_result_entry_abnormal: true,
            txt_special_instruction_label_abnormal: "Description",
            txt_description_normal: "",
            txt_description_abnormal: "",
            swt_show_remarks: false,
            tgl_btn_note_type_remarks: "textbox",
            txt_remarks_label: "Remarks",
          },
        ],
        numericTextDataList: [
          // {
          //   reference_id: uuidv4(),
          //   numerictext_header_id: 0,
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   tgl_button_numeric_text: "horizontal",
          //   horizontal_data: [],
          //   additionalFieldList: [],
          // },
          // {
          //   reference_id: uuidv4(),
          //   numerictext_header_id: 0,
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   tgl_button_numeric_text: "horizontal",
          //   horizontal_data: [],
          //   additionalFieldList: [],
          // },
        ],
        echoTypeDataList: [
          {
            reference_id: uuidv4(),
            ddl_age_from_stream: "Year(s)",
            ddl_age_to_stream: "Year(s)",
            txt_caption: "Patient Information Report",
            ddl_gender_codes: ["Male"],
            txt_age_to: 5,
            txt_age_from: 1,
            atc_doctor_ids: [
              { doctor_id: 0, doctor_code: "papp", doctor_name: "Dr. Mittal" },
            ],
            ddl_impression: "Positive",
            txt_pap: "10.5",
            ck_impression: "Detailed analysis completed",

            swt_measurement_table_image_uploader: true,
            txt_no_of_rows_measurement_table: "1",
            txt_no_of_columns_measurement_table: "1",
            txt_table_caption_measurement_table: "Measurement Data",
            txt_seq_no_measurement_table: 1,
            measurement_table: [
              {
                reference_id: uuidv4(),
                series_no: 1,
                row_position: 0,
                column_position: 0,
                is_editable: false,
                column_value: "Value",
                font_style: "crRegular",
                prefix: null,
                field_type: "",
                is_required: false,
                is_numeric: false,
                suffix: null,
              },
            ],

            swt_value_table_image_uploader: true,
            txt_table_caption_value_table: "Value Data",
            txt_no_of_rows_value_table: "1",
            txt_no_of_columns_value_table: "1",
            txt_seq_no_value_table: 3,

            value_table: [
              {
                reference_id: uuidv4(),
                series_no: 1,
                row_position: 0,
                column_position: 0,
                is_editable: false,
                column_value: "Value",
                font_style: "crRegular",
                prefix: null,
                field_type: "",
                is_required: false,
                is_numeric: false,
                suffix: null,
              },
            ],

            swt_summary_table_image_uploader: false,
            txt_table_caption_summary_table: "Summary Overview",
            txt_no_of_rows_summary_table: "1",
            txt_no_of_columns_summary_table: "1",
            txt_seq_no_summary_table: 2,
            summary_table: [
              {
                reference_id: uuidv4(),
                series_no: 1,
                row_position: 0,
                column_position: 0,
                is_editable: false,
                column_value: "Value",
                font_style: "crRegular",
                prefix: null,
                field_type: "",
                is_required: false,
                is_numeric: false,
                suffix: null,
              },
            ],
          },
        ],
        tabularDataList: [
          {
            tabular_reference_id: uuidv4(),
            tabular_header_id: null,
            txt_caption: "Adult",
            test_component_id: null,
            txt_tabular_code: "C-001",
            txt_set_of: "2",
            txt_table_caption: "DRUG SCREENING",
            txt_no_of_rows: "2",
            txt_no_of_columns: "1",
            ddl_gender_codes: "MALE",
            txt_age_from: "18",
            txt_age_to: "100",
            ddl_age_from_stream: "Year(s)",

            ddl_age_to_stream: "Year(s)",

            swt_status: true,
            tabular_lines: [
              {
                reference_id: uuidv4(),
                tabular_header_id: null,
                tabular_line_id: null,
                series_no: null,
                row_position: 0,
                column_position: 0,
                is_editable: false,
                column_name: "col_0 rows_0",
                column_value: "",
                font_style: "crRegular",
                status: true,
              },
              {
                reference_id: uuidv4(),
                tabular_header_id: null,
                tabular_line_id: null,
                series_no: null,
                row_position: 1,
                column_position: 0,
                is_editable: false,
                column_name: "col_0 rows_1",
                column_value: "",
                font_style: "crRegular",
                status: true,
              },
            ],
            isValid: false,
            test_age_gender_segment_id: null,
          },
          {
            isValid: false,
            test_age_gender_segment_id: null,
            tabular_reference_id: uuidv4(),
            tabular_header_id: null,
            txt_caption: "Child",
            test_component_id: null,
            txt_tabular_code: "C-001",
            txt_set_of: "2",
            txt_table_caption: "DRUG SCREENING",
            txt_no_of_rows: "0",
            txt_no_of_columns: "0",
            ddl_gender_codes: "MALE",
            txt_age_from: "0",
            txt_age_to: "17",
            ddl_age_from_stream: "Year(s)",

            ddl_age_to_stream: "Year(s)",

            swt_status: true,
            tabular_lines: [],
          },
        ],
        mammographyDetailList: [
          {
            reference_id: uuidv4(),
            mammography_header_id: 0,
            txt_caption: "Female",
            ddl_gender_codes: "FEMALE",
            ddl_age_from_stream: "Year(s)",
            ddl_age_to_stream: "Year(s)",
            txt_age_from: "1",
            txt_age_to: "18",
            ddl_direction: "",
            swt_mammogram_tabel_image_uploader: true,
            txt_clinical: "",
            txt_breast_composition: "",
            ck_impression: "",
            txt_technique: "",
            txt_breast_issue: "",
            ddl_direction_level: "Header",
            mammogram_table: [
              {
                header_reference_id: "",
                mammography_header_id: 0,
                mammography_line_id: 0,
                id: "",
                show_direction: true,
                field: [],
                value: [],
                parent_index: 0,
              },
            ],
          },
        ],
        XRay: [
          // {
          //   ck_free_text: "",
          //   swt_is_image_upload: false,
          //   special_instruction_sequence_no: 1,
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: "Male",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "1",
          //   txt_age_to: "2",
          //   ddl_result_type: "Free Text",
          //   swt_is_save_tamplate: false,
          //   additionalFieldList: [
          //     {
          //       code: "ADDITIONAL_1",
          //       value: "",
          //       label: "Additional 1",
          //       seq_num: 0,
          //       field_number: 1,
          //     },
          //   ],
          // },
          // {
          //   swt_is_image_upload: false,
          //   ck_free_text: "",
          //   special_instruction_sequence_no: 1,
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes:  "Female",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "11",
          //   txt_age_to: "21",
          //   ddl_result_type: "Free Text",
          //   swt_is_save_tamplate: false,
          //   additionalFieldList: [
          //     {
          //       code: "ADDITIONAL_1",
          //       value: "",
          //       label: "Additional 1",
          //       seq_num: 0,
          //       swt_status: true,
          //       field_number: 1,
          //     },
          //   ],
          // },
        ],
        CultureTest: [
          //   {
          //   title: [],
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   swt_is_colony_count: false,
          //   txt_colony_count_default_value: "",
          //   txt_colony_count_label: "",
          //   swt_is_gram_strain: false,
          //   ddl_gram_stain_default_value: "",
          //   txt_gram_strain_label: "",
          //   swt_is_organism: false,
          //   ddl_organism_default_value: "",
          //   txt_organism_isolated_label: "",
          //   swt_is_solid_media: false,
          //   ddl_solid_media_default_value: "",
          //   txt_solid_media_label: "",
          //   swt_is_liquid_media: false,
          //   ddl_liquid_media_default_value: "",
          //   txt_liquid_media_label: "",
          //   swt_is_report_type: false,
          //   report_type_default_value: "",
          //   txt_report_type_label: "",
          //   swt_culture_type: true,
          //   txt_code: "",
          //   ddl_max_count: 1,
          //   swt_status: true,
          //   txt_description: "",
          //   test_component_id: undefined,
          //   json_culture_test_lines: []
          // },
          // {
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   swt_is_colony_count: false,
          //   txt_colony_count_default_value: "",
          //   txt_colony_count_label: "",
          //   swt_is_gram_strain: false,
          //   ddl_gram_stain_default_value: "",
          //   txt_gram_strain_label: "",
          //   swt_is_organism: false,
          //   ddl_organism_default_value: "",
          //   txt_organism_isolated_label: "",
          //   swt_is_solid_media: false,
          //   ddl_solid_media_default_value: "",
          //   txt_solid_media_label: "",
          //   swt_is_liquid_media: false,
          //   ddl_liquid_media_default_value: "",
          //   txt_liquid_media_label: "",
          //   swt_is_report_type: false,
          //   report_type_default_value: "",
          //   txt_report_type_label: "",
          //   swt_culture_type: true,
          //   txt_code: "",
          //   ddl_max_count: 1,
          //   swt_status: true,
          //   txt_description: "",
          //   test_component_id: undefined,
          //   json_culture_test_lines: []
          // },
        ],
        MRI: [
          // {
          //   swt_is_image_upload: false,
          //   ck_free_text: "",
          //   special_instruction_sequence_no: 1,
          //   txt_caption: "Adult",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "18",
          //   txt_age_to: "100",
          //   ddl_result_type: "Free Text",
          //   swt_special_instruction: true,
          //   txt_special_instruction: "",
          //   swt_is_save_tamplate: false,
          //   additionalFieldList: [
          //     {
          //       code: "ADDITIONAL_1",
          //       value: "",
          //       label: "Additional 1",
          //       seq_num: 0,
          //       field_number: 1,
          //     },
          //   ],
          // },
          // {
          //   swt_is_image_upload: false,
          //   ck_free_text: "",
          //   special_instruction_sequence_no: 1,
          //   txt_caption: "Child",
          //   ddl_gender_codes: "MALE",
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "0",
          //   txt_age_to: "17",
          //   ddl_result_type: "Free Text",
          //   swt_is_save_tamplate: false,
          //   additionalFieldList: [
          //     {
          //       code: "ADDITIONAL_1",
          //       value: "",
          //       label: "Additional 1",
          //       seq_num: 0,
          //       swt_status: true,
          //       field_number: 1,
          //     },
          //   ],
          // },
        ],
        USG: [
          // {
          //   usg_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "1",
          //   txt_age_to: "2",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   special_instruction_seq_num: null,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
          // {
          //   usg_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male", "Female"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "75687",
          //   txt_age_to: "675",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   special_instruction_seq_num: null,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl No",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
        ],
        CtScan: [
          // {
          //   ctscan_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male", "Female"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "1",
          //   txt_age_to: "2",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl No",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
          // {
          //   ctscan_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "1234",
          //   txt_age_to: "22342",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl No",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
        ],
        TEXT: [
          // {
          //   text_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "1",
          //   txt_age_to: "2",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
          // {
          //   text_reference_id: uuidv4(),
          //   txt_caption: "ALL GENDERS",
          //   ddl_gender_codes: ["Male", "Female"],
          //   ddl_age_from_stream: "Year(s)",
          //   ddl_age_to_stream: "Year(s)",
          //   txt_age_from: "75687",
          //   txt_age_to: "675",
          //   ddl_result_type: "FREETEXT",
          //   swt_is_image_upload: true,
          //   ck_free_text: "",
          //   swt_is_save_template: true,
          //   additionalFieldList: [
          //     {
          //       code: "Sl",
          //       field_number: 1,
          //       label: "Sl No",
          //       seq_num: 4,
          //       status: true,
          //       value: "",
          //     },
          //   ],
          // },
        ],
      });
    },
    getMultipleGroupTypeData: () => state.multipleGroupTypeDataList.value,
    getGroupTypeData: () => state.groupTypeList.value,
    setMultipleGroupTypeData: (pGroupTypeDataList: IMultipleGroupTypeList) => {
      if (pGroupTypeDataList) {
        state.multipleGroupTypeDataList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }

          p.push(pGroupTypeDataList);
          return p;
        });
      }
    },
    setGroupTypeData: (pGroupTypeDataList: IGroupType) => {
      if (pGroupTypeDataList) {
        state.groupTypeList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }

          p.push(pGroupTypeDataList);
          return p;
        });
      }
    },

    updateGroupType: (index: number, pGroupData: IGroupType) => {
      const reference_id = state.groupTypeList.value[index];
      state.groupTypeList[index]?.merge(pGroupData);
      // }
    },
    updateMultipleGroupType: (
      index: number,
      pGroupData: IMultipleGroupTypeList
    ) => {
      const reference_id = state.multipleGroupTypeDataList.value[index];
      state.multipleGroupTypeDataList[index]?.merge(pGroupData);
      // }
    },
    addGroupTypeLine: (index: number, pMultipleData: IGroupTypeList) => {
      if (pMultipleData) {
        state.groupTypeList[index]?.group_type_list?.set(
          (p?: IGroupTypeList[]) => {
            if (p === undefined || p === null) {
              p = [];
            }
            p.push(pMultipleData);
            return p;
          }
        );
      }
    },

    addGroupTypeList: async (pGroupType: IGroupType[]) => {
      state.groupTypeList.set((p) => {
        pGroupType.forEach((item) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.groupTypeList.value.length;
    },
    addMultipleGroupTypeList: async (pMultipleGroupType: any) => {
      state.multipleGroupTypeDataList.set((p: any[]) => {
        pMultipleGroupType.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.multipleGroupTypeDataList.value.length;
    },
    bulkSetJsonUpdateGroupType: async (
      pjson_UpdateMultipleGroupTypeList: IGroupType[]
    ) => {
      if (pjson_UpdateMultipleGroupTypeList) {
        const cMultipleGroupType = pjson_UpdateMultipleGroupTypeList?.map(
          (mItem: IGroupType, index: number) => mItem
        );

        state.groupTypeList.set(cMultipleGroupType);
      }
    },
    update_Group_list: (pIndex: number, pGroupType?: IGroupTypeList) => {
      const vdata = state.groupTypeList[pIndex].group_type_list;
      if (pGroupType) {
        const line_reference_id = pGroupType?.line_reference_id;
        state.groupTypeList[pIndex].group_type_list?.set((p) => {
          if (p) {
            const vIndex = p?.findIndex(
              (x) => x?.line_reference_id === line_reference_id
            );

            p[vIndex] = pGroupType;
            return p;
          }
        });
      }
    },
    getGroupTypeDataByIndex: (index: number) => {
      const vGroupType = state.groupTypeList[index].value;
      const vNewGroupType = {
        txt_caption: vGroupType?.txt_caption,
        ddl_gender_codes: vGroupType?.ddl_gender_codes,
        ddl_age_from_stream: vGroupType?.ddl_age_from_stream,
        ddl_age_to_stream: vGroupType?.ddl_age_to_stream,
        txt_age_from: vGroupType?.txt_age_from,
        txt_age_to: vGroupType?.txt_age_to,
        group_type_list: vGroupType?.group_type_list,
      };
      return vNewGroupType;
    },
    getGroupTypeDataLinetByIndex: (index: number) => {
      const vGroupType = state.groupTypeList[index].group_type_list.value;
      return vGroupType;
    },
    addMultipleGroupTypeLine: (index: number, pMultipleData: IMulTypeData) => {
      if (pMultipleData) {
        state.multipleGroupTypeDataList[index]?.multiple_group_type?.set(
          (p?: IMulTypeData[]) => {
            if (p === undefined || p === null) {
              p = [];
            }
            p.push(pMultipleData);
            return p;
          }
        );
      }
    },
    bulkSetJsonUpdateMultipleGroupType: async (
      pjson_UpdateMultipleGroupTypeList: IMulTypeData[]
    ) => {
      if (pjson_UpdateMultipleGroupTypeList) {
        const cMultipleGroupType = pjson_UpdateMultipleGroupTypeList?.map(
          (mItem: IMulTypeData, index: number) => mItem
        );

        state.multipleGroupTypeDataList.set(cMultipleGroupType);
      }
    },

    update_multipleGroup_list: (
      pIndex: number,
      pMultipleGroup?: IMulTypeData
    ) => {
      const vdata = state.multipleGroupTypeDataList[pIndex].multiple_group_type;
      if (pMultipleGroup) {
        const line_reference_id = pMultipleGroup?.line_reference_id;
        state.multipleGroupTypeDataList[pIndex].multiple_group_type?.set(
          (p) => {
            if (p) {
              const vIndex = p?.findIndex(
                (x) => x?.line_reference_id === line_reference_id
              );

              p[vIndex] = pMultipleGroup;
              return p;
            }
          }
        );
      }
    },

    getTabularTypeDataList: () => state.tabularDataList.value,
    setTabularTypeDataList: (pTabularTypeDataList: ITabularData) => {
      if (pTabularTypeDataList) {
        state.tabularDataList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pTabularTypeDataList);
          return p;
        });
      }
    },
    updateTabularTypeDataList: (index: number, pTabularData: ITabularData) => {
      const reference_id = state.tabularDataList.value[index];

      state.tabularDataList[index]?.merge(pTabularData);
    },

    bulkSetJsoN_TabularTypeDataList: async (
      pjson_TabularTypeDataList: ITabularData[]
    ) => {
      if (pjson_TabularTypeDataList?.length > 0) {
        // state.tabularDataList.set([]);
        const cTabularList = pjson_TabularTypeDataList?.map(
          (mItem: ITabularData, index: number) => mItem
          //  ({
          //   ...mItem,
          //   // TabularTypeDataList_reference_id:
          //   //   state.tabularDataList.value[index]?.tabular_reference_id,
          //   // reference_id: uuidv4(),
          // })
        );
        // state.tabularDataList.de

        state.tabularDataList.set(cTabularList);
      }
    },

    getEchoTypeDataList: () => state.echoTypeDataList.value,
    setEchoTypeDataList: (pEchoTypeDataList: IEchoData) => {
      if (pEchoTypeDataList) {
        state.echoTypeDataList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pEchoTypeDataList);
          return p;
        });
      }
    },
    updateEchoTypeDataList: (index: number, pEchoData: IEchoData) => {
      const reference_id = state.echoTypeDataList.value[index];

      state.echoTypeDataList[index]?.merge(pEchoData);
    },

    getSpecialInstructionDta: () => state.specialInstructionData.value,

    setSpecialInstructionDataList: (
      pSpecialInstructionData: ISpecialInstruction
    ) => {
      if (pSpecialInstructionData) {
        state.specialInstructionData?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }

          p.push(pSpecialInstructionData);
          return p;
        });
      }
    },

    bulkSetJson_SpecialInstructionDataList: async (
      pjson_SpecialInstructionDataList: ISpecialInstruction[]
    ) => {
      if (pjson_SpecialInstructionDataList) {
        const cBulkLocationList = pjson_SpecialInstructionDataList?.map(
          (mItem: ISpecialInstruction, index: number) => ({
            ...mItem,
            // SpecialInstructionDataList_reference_id:
            //   state.specialInstructionData.value[index],
            // reference_id: uuidv4(),
          })
        );
        state.specialInstructionData.set(cBulkLocationList);
      }
    },

    updateSpecialInstructionDataList: (
      index: number,
      pGroupData: ISpecialInstruction
    ) => {
      state.specialInstructionData[index]?.merge(pGroupData);
    },

    getMultipleGroupTypeDataListByIndex: (index: number) => {
      const vGroupType = state.multipleGroupTypeDataList[index].value;
      const vNewGroupType = {
        txt_caption: vGroupType?.txt_caption,
        txt_sequence_no: vGroupType?.txt_sequence_no,
        ddl_gender_codes: vGroupType?.ddl_gender_codes,
        ddl_age_from_stream: vGroupType?.ddl_age_from_stream,
        ddl_age_to_stream: vGroupType?.ddl_age_to_stream,
        txt_age_from: vGroupType?.txt_age_from,
        txt_age_to: vGroupType?.txt_age_to,
        swt_special_instruction: vGroupType?.swt_special_instruction,
        txt_special_instruction: vGroupType?.txt_special_instruction,
        swt_show_special_instruction: vGroupType?.swt_show_special_instruction,
        txt_show_special_instruction_on_result:
          vGroupType?.txt_show_special_instruction_on_result,
        swt_instruction: vGroupType?.swt_instruction,
        tgl_btn_note_type: vGroupType?.tgl_btn_note_type,
        swt_print_special_instruction_normal:
          vGroupType?.swt_print_special_instruction_normal,
        swt_print_on_report_normal: vGroupType?.swt_print_on_report_normal,
        swt_view_on_test_result_entry_normal:
          vGroupType?.swt_view_on_test_result_entry_normal,
        txt_special_instruction_label_normal:
          vGroupType?.txt_special_instruction_label_normal,
        txt_description_normal: vGroupType?.txt_description_normal,
        multiple_group_type: vGroupType?.multiple_group_type,
      };
      return vNewGroupType;
    },
    getMultipleGroupTypeDataLinetByIndex: (index: number) => {
      const vGroupType =
        state.multipleGroupTypeDataList[index].multiple_group_type.value;
      return vGroupType;
    },
    getNumericDetailsDataList: () => state.numericDetailsList.value,
    setNumericDetailsDataList: (
      pNumericDetailsDataList: INumeric_Details_Data_list
    ) => {
      if (pNumericDetailsDataList) {
        state.numericDetailsList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }

          p.push(pNumericDetailsDataList);
          return p;
        });
      }
    },
    bulkSetJson_NumericDetailsDataList: async (
      pjson_NumericDetailsDataList: INumeric_Details_Data_list[]
    ) => {
      if (pjson_NumericDetailsDataList) {
        const cBulkLocationList = pjson_NumericDetailsDataList?.map(
          (mItem: INumeric_Details_Data_list, index: number) => ({
            ...mItem,
            // NumericDetailsData_reference_id:
            //   state.numericDetailsList?.value[index],
            reference_id: uuidv4(),
          })
        );
        state.numericDetailsList.set(cBulkLocationList);
      }
    },
    getNumericDetailsDataListByIndex: (index: number) => {
      const vNumericDetails = state.numericDetailsList[index].value;
      const vNewNumericDetails = {
        reference_id: vNumericDetails.reference_id,
        ddl_age_from_stream: vNumericDetails.ddl_age_from_stream,
        ddl_age_to_stream: vNumericDetails.ddl_age_to_stream,
        txt_caption: vNumericDetails.txt_caption,
        txt_age_to: vNumericDetails.txt_age_to,
        txt_age_from: vNumericDetails.txt_age_from,
        ddl_gender_codes: vNumericDetails.ddl_gender_codes.toString(),
        txt_low_value: vNumericDetails.txt_low_value,
        txt_high_value: vNumericDetails.txt_high_value,
        ddl_reporting_uom: vNumericDetails.ddl_reporting_uom,
        txt_range_label: vNumericDetails.txt_range_label,
        ddl_range_label_alignment: vNumericDetails.ddl_range_label_alignment,
        swt_status: vNumericDetails.swt_status,
        dt_active_from: vNumericDetails.dt_active_from,
        dt_active_to: vNumericDetails.dt_active_to,
        ddl_high_value_start_option:
          vNumericDetails.ddl_high_value_start_option,
        ddl_high_value_end_option: vNumericDetails.ddl_high_value_end_option,
        ddl_low_value_start_option: vNumericDetails.ddl_low_value_start_option,
        ddl_low_value_end_option: vNumericDetails.ddl_low_value_end_option,
      };
      return vNewNumericDetails;
    },
    // isValidateNumericdetail: (index: number) => {
    //   const numericDetailsData = state.numericDetailsList?.value[index]
    //   const vCheckData = numericDetailsData?.txt_low_value
    //   const isValidNumeric = Object.keys(vCheckData).some(key => {
    //     const value = vCheckData[key as keyof typeof vCheckData];
    //     if (value !== "" && value !== null && value !== undefined) {
    //       return (isValid = true)
    //     } else {
    //       return (isValid = false)
    //     }
    //   });
    //   return isValidNumeric
    // },
    add_jsonnumericDataList: async (pNumericDetailsDataList: any) => {
      state.numericDetailsList.set((p: any[]) => {
        pNumericDetailsDataList.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.numericDetailsList.value.length;
    },
    updateNumericDetailsList: (
      index: number,
      pGroupData: INumeric_Details_Data_list
    ) => {
      // const checkValid = state.numericDetailsList.value[index];
      if (
        pGroupData?.txt_low_value !== "" &&
        pGroupData?.txt_low_value !== null &&
        pGroupData?.txt_low_value !== undefined
      ) {
        pGroupData.isValid = true;
      } else {
        pGroupData.isValid = false;
      }
      state.numericDetailsList[index]?.merge(pGroupData);
    },
    // numeric club
    getNumericClub: () => state.numericClubList.value,
    setNumericClub: (pNumericClub: INumericClubStore) => {
      if (pNumericClub) {
        state.numericClubList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pNumericClub);
          return p;
        });
      }
    },
    add_jsonNumericClub: async (pNumericClubList: any) => {
      state.numericClubList.set((p: any[]) => {
        pNumericClubList.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.numericClubList.value.length;
    },
    add_jsonUSG: async (pUSG: any) => {
      state.USG.set((p: any[]) => {
        pUSG.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.USG.value.length;
    },
    add_jsonNumericGroup: async (pUSG: any) => {
      state.numericGroupList.set((p: any[]) => {
        pUSG.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.USG.value.length;
    },
    add_jsonCTSCAN: async (pCtScan: any) => {
      state.CtScan.set((p: any[]) => {
        pCtScan.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.CtScan.value.length;
    },
    add_jsonTEXT: async (pText: any) => {
      state.TEXT.set((p: any[]) => {
        pText.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.TEXT.value.length;
    },
    add_jsonMRI: async (pMRI: any) => {
      state.MRI.set((p: any[]) => {
        pMRI.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.MRI.value.length;
    },
    add_jsonXRAY: async (pXRAY: any) => {
      state.XRay.set((p: any[]) => {
        pXRAY.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.XRay.value.length;
    },
    add_jsonCultureTest: async (pXRAY: any) => {
      state.CultureTest.set((p: any[]) => {
        pXRAY.forEach((item: any) => {
          p.push({
            ...item,
          });
        });
        return p;
      });
      return state.XRay.value.length;
    },
    bulkSetNumericClub: (pNumericClubList: INumericClubStore[]) => {
      debugger;
      if (pNumericClubList) {
        const cNumericClubList = pNumericClubList?.map(
          (mItem: INumericClubStore, index: number) => ({
            ...mItem,
          })
        );
        state.numericClubList.set(cNumericClubList);
      }
    },
    updateNumericClub: (
      index: number,
      pClub: {
        isValid?: boolean;
        ddl_age_from_stream: string | undefined;
        ddl_age_to_stream: string | undefined;
        txt_caption: string | undefined;
        txt_age_to: string;
        txt_age_from: string;
        ddl_gender_codes: string;
        numeric_club?: any[];
      }
    ) => {
      const reference_id = state.numericClubList.value[index];
      if (
        pClub &&
        Array.isArray(pClub.numeric_club) &&
        pClub.numeric_club.length > 0
      ) {
        pClub.isValid = true;
      } else {
        pClub.isValid = false;
      }

      state.numericClubList[index]?.merge(pClub);
    },
    add_club_list: (pIndex: number, pClub: INumericClubList) => {
      if (pClub) {
        state.numericClubList[pIndex]?.numeric_club?.set((p) => {
          p.push(pClub);
          return p;
        });
      }
    },

    update_club_list: (pIndex: number, pClub: INumericClubList) => {
      const vdata = state.numericClubList[pIndex].numeric_club;
      if (pClub) {
        const line_reference_id = pClub?.line_reference_id;
        state.numericClubList[pIndex].numeric_club.set((p) => {
          const vIndex = p.findIndex(
            (x) => x?.line_reference_id === line_reference_id
          );
          p[vIndex] = pClub;
          return p;
        });
      }
    },
    // numeric group
    getNumericGroup: () => state.numericGroupList.value,
    setNumericGroup: (pNumericGroup: INumericGroupStore) => {
      if (pNumericGroup) {
        state.numericGroupList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pNumericGroup);
          return p;
        });
      }
    },
    bulkSetNumericGroup: async (pNumericGroupList: INumericGroupStore[]) => {
      if (pNumericGroupList) {
        const cBulkGroup = pNumericGroupList?.map(
          (mItem: INumericGroupStore, index: number) => ({
            ...mItem,
            reference_id: uuidv4(),
          })
        );
        state.numericGroupList.set(cBulkGroup);
      }
    },
    updateNumericGroup: (
      index: number,
      pGroup: {
        ddl_age_from_stream: string | undefined;
        ddl_age_to_stream: string | undefined;
        txt_caption: string | undefined;
        txt_age_to: string;
        txt_age_from: string;
        ddl_gender_codes: string;
      }
    ) => {
      state.numericGroupList[index]?.merge(pGroup);
    },
    add_numeric_group_list: (pIndex: number, pGroup: INumericGroupList) => {
      if (pGroup) {
        state.numericGroupList[pIndex]?.numeric_group?.set((p) => {
          p.push(pGroup);
          return p;
        });
      }
    },

    update_numeric_group_list: (pIndex: number, pGroup?: INumericGroupList) => {
      if (pGroup) {
        const line_reference_id = pGroup?.line_reference_id;
        state.numericGroupList[pIndex].numeric_group.set((p) => {
          const vIndex = p.findIndex(
            (x) => x?.line_reference_id === line_reference_id
          );
          p[vIndex] = pGroup;
          return p;
        });
      }
    },
    getNumericTextDataList: () => state.numericTextDataList.value,
    setNumericTextDetailsDataList: (
      pNumericTextDetailsDataList: INumericTextData
    ) => {
      if (pNumericTextDetailsDataList) {
        (pNumericTextDetailsDataList.reference_id = uuidv4()),
          state.numericTextDataList?.set((p) => {
            if (p === undefined || p === null) {
              p = [];
            }

            p.push(pNumericTextDetailsDataList);
            return p;
          });
      }
    },
    bulkSetNumerictextTypeDataList: async (
      p_json_numeric_text: INumericTextData[]
    ) => {
      if (p_json_numeric_text) {
        const cNumerictext = p_json_numeric_text?.map(
          (mItem: INumericTextData, index: number) => mItem
        );
        state.numericTextDataList.set(cNumerictext);
      }
    },

    add_jsonnumericTextDataList: async (
      pNumericTextDetailsDataList: INumericTextData[]
    ) => {
      state.numericTextDataList.set((p: INumericTextData[]) => {
        pNumericTextDetailsDataList.forEach((item: INumericTextData) => {
          p.push({
            ...item,
            tgl_button_numeric_text: "horizontal",
            horizontal_data: [],
            additionalFieldList: [],
          });
        });
        return p;
      });
      return state.numericTextDataList.value.length;
    },

    // updateNumericTextDetailsList: (
    //   index: number,
    //   pNumericText: INumericTextData
    // ) => {
    //   pNumericText.horizontal_data = pNumericText?.horizontal_data?.map(
    //     (x: IHorizontalData) => ({
    //       ...x,
    //       header_reference_id: pNumericText.reference_id,
    //     })
    //   );
    //   pNumericText.additionalFieldList = pNumericText?.additionalFieldList?.map(
    //     (x: IAdditionalFieldCom1) => ({
    //       ...x,
    //       header_reference_id: pNumericText.reference_id,
    //     })
    //   );
    //   state.numericTextDataList[index]?.merge(pNumericText);
    // },

    updateNumericTextDetailsList: (
      index: number,
      pNumericText: INumericTextData
    ) => {
      pNumericText.horizontal_data = pNumericText?.horizontal_data?.map(
        (x: IHorizontalData) => ({
          ...x,
          header_reference_id: pNumericText.reference_id,
        })
      );

      pNumericText.additionalFieldList = pNumericText?.additionalFieldList?.map(
        (x: IAdditionalFieldCom1) => ({
          ...x,
          header_reference_id: pNumericText.reference_id,
        })
      );
      const hasSwtInvestigationhorizontal = pNumericText?.horizontal_data?.some(
        (x: IHorizontalData) =>
          x.swt_investigation &&
          x.swt_investigation !== "" &&
          x.swt_investigation !== undefined &&
          x.swt_investigation !== null
      );
      const hasSwtInvestigationvertical = pNumericText?.additionalFieldList?.some(
        (x: IAdditionalFieldCom1) =>
          x.code === "Investigation" &&
          x.value !== "" &&
          x.value !== undefined &&
          x.value !== null
      );
      if (hasSwtInvestigationhorizontal) {
        pNumericText.isValid = hasSwtInvestigationhorizontal ? true : false;
      }
      if (hasSwtInvestigationvertical) {
        pNumericText.isValid = hasSwtInvestigationvertical ? true : false;
      }
      state.numericTextDataList[index]?.merge(pNumericText);
    },

    getMammographyDetailList: () => state.mammographyDetailList.value,
    setMammographyDetailList: (pmammographyDetailList: IMammographyData) => {
      if (pmammographyDetailList) {
        (pmammographyDetailList.reference_id = uuidv4()),
          state.mammographyDetailList?.set((p) => {
            if (p === undefined || p === null) {
              p = [];
            }
            p.push(pmammographyDetailList);
            return p;
          });
      }
    },

    updateMammographyDetailList: (
      index: number,
      pmammographyDetailList: IMammographyData
    ) => {
      pmammographyDetailList.mammogram_table = pmammographyDetailList?.mammogram_table?.map(
        (x: IMammogram_table, index: number) => ({
          ...x,
          header_reference_id: pmammographyDetailList.reference_id,
        })
      );
      state.mammographyDetailList[index]?.merge(pmammographyDetailList);
    },
    getXRay: () => state.XRay.value,
    getCultureTest: () => state.CultureTest.value,
    getMRI: () => state.MRI.value,
    setXRay: (pNumericTextDetailsDataList: IXray_MRI) => {
      if (pNumericTextDetailsDataList) {
        state.XRay?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pNumericTextDetailsDataList);
          return p;
        });
      }
    },
    setCultureTest: (pNumericTextDetailsDataList: ICultureTest) => {
      if (pNumericTextDetailsDataList) {
        state.CultureTest?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pNumericTextDetailsDataList);
          return p;
        });
      }
    },
    setMRI: (pNumericTextDetailsDataList: IXray_MRI) => {
      if (pNumericTextDetailsDataList) {
        state.MRI?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pNumericTextDetailsDataList);
          return p;
        });
      }
    },
    updateXRay: (index: number, pGroupData: IXray_MRI) => {
      state.XRay[index]?.merge(pGroupData);
    },
    updateCultureTest: (index: number, pGroupData: IDefaultValue) => {
      state.CultureTest[index]?.merge(pGroupData);
    },
    updateMRI: (index: number, pGroupData: IXray_MRI) => {
      state.MRI[index]?.merge(pGroupData);
    },
    add_additional_list_Xray: (
      pIndex: number,
      pAdditionalData: IAdditionalFieldCom
    ) => {
      if (pAdditionalData) {
        state.XRay[pIndex].additionalFieldList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pAdditionalData);
          return p;
        });
      }
    },
    add_additional_list_MRI: (
      pIndex: number,
      pAdditionalData: IAdditionalFieldCom
    ) => {
      if (pAdditionalData) {
        state.MRI[pIndex].additionalFieldList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pAdditionalData);
          return p;
        });
      }
    },
    getXRayByIndex: (index: number) => {
      const vNumericTextDetails = state.XRay[index].value;
      const vNewNumericTextDetails = {
        isValidated: vNumericTextDetails.isValidated,
        txt_caption: vNumericTextDetails.txt_caption,
        ddl_gender_codes: vNumericTextDetails.ddl_gender_codes,
        ddl_age_from_stream: vNumericTextDetails.ddl_age_from_stream,
        ddl_age_to_stream: vNumericTextDetails.ddl_age_to_stream,
        txt_age_from: vNumericTextDetails.txt_age_from,
        txt_age_to: vNumericTextDetails.txt_age_to,
        swt_special_instruction: vNumericTextDetails?.swt_special_instruction,
        txt_special_instruction: vNumericTextDetails?.txt_special_instruction,
        swt_show_special_instruction:
          vNumericTextDetails?.swt_show_special_instruction,
        txt_show_special_instruction_on_result:
          vNumericTextDetails?.txt_show_special_instruction_on_result,
        swt_print_special_instruction_normal:
          vNumericTextDetails?.swt_print_special_instruction_normal,
        swt_print_on_report_normal:
          vNumericTextDetails?.swt_print_on_report_normal,
        swt_view_on_test_result_entry_normal:
          vNumericTextDetails?.swt_view_on_test_result_entry_normal,
        txt_special_instruction_label_normal:
          vNumericTextDetails?.txt_special_instruction_label_normal,
        txt_description_normal: vNumericTextDetails?.txt_description_normal,
      };
      return vNewNumericTextDetails;
    },
    getCultureTestByIndex: (index: number) => {
      const vNumericTextDetails = state.CultureTest[index].value;
      const vNewNumericTextDetails = {
        txt_caption: vNumericTextDetails.txt_caption,
        ddl_gender_codes: vNumericTextDetails.ddl_gender_codes,
        ddl_age_from_stream: vNumericTextDetails.ddl_age_from_stream,
        ddl_age_to_stream: vNumericTextDetails.ddl_age_to_stream,
        txt_age_from: vNumericTextDetails.txt_age_from,
        txt_age_to: vNumericTextDetails.txt_age_to,
      };
      return vNewNumericTextDetails;
    },
    getMRIByIndex: (index: number) => {
      const vNumericTextDetails = state.XRay[index].value;
      const vNewNumericTextDetails = {
        isValidated: vNumericTextDetails.isValidated,
        txt_caption: vNumericTextDetails.txt_caption,
        ddl_gender_codes: vNumericTextDetails.ddl_gender_codes,
        ddl_age_from_stream: vNumericTextDetails.ddl_age_from_stream,
        ddl_age_to_stream: vNumericTextDetails.ddl_age_to_stream,
        txt_age_from: vNumericTextDetails.txt_age_from,
        txt_age_to: vNumericTextDetails.txt_age_to,
        swt_special_instruction: vNumericTextDetails?.swt_special_instruction,
        txt_special_instruction: vNumericTextDetails?.txt_special_instruction,
        swt_show_special_instruction:
          vNumericTextDetails?.swt_show_special_instruction,
        txt_show_special_instruction_on_result:
          vNumericTextDetails?.txt_show_special_instruction_on_result,
        swt_print_special_instruction_normal:
          vNumericTextDetails?.swt_print_special_instruction_normal,
        swt_print_on_report_normal:
          vNumericTextDetails?.swt_print_on_report_normal,
        swt_view_on_test_result_entry_normal:
          vNumericTextDetails?.swt_view_on_test_result_entry_normal,
        txt_special_instruction_label_normal:
          vNumericTextDetails?.txt_special_instruction_label_normal,
        txt_description_normal: vNumericTextDetails?.txt_description_normal,
      };
      return vNewNumericTextDetails;
    },
    getUSG: () => state.USG.value,
    getCtScan: () => state.CtScan.value,
    getText: () => state.TEXT.value,
    add_additional_listUSG: (
      pIndex: number,
      pAdditionalData: IAdditionalFieldCom
    ) => {
      if (pAdditionalData) {
        state.USG[pIndex].additionalFieldList?.set(
          (p: IAdditionalFieldCom[]) => {
            if (p === undefined || p === null) {
              p = [];
            }
            p.push(pAdditionalData);
            return p;
          }
        );
      }
    },
    setUSG: (pUSGData: IUSGStore) => {
      if (pUSGData) {
        state.USG?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pUSGData);
          return p;
        });
      }
    },
    updateUSG: (
      index: number,
      pUSGData: {
        txt_caption?: string;
        ddl_gender_codes?: string;
        ddl_age_from_stream?: string;
        ddl_age_to_stream?: string;
        txt_age_from?: string;
        txt_age_to?: string;
        ddl_result_type?: string;
        swt_is_save_template?: boolean;
        swt_is_image_upload?: boolean;
        ck_free_text?: string;
        special_instruction_seq_num?: number | null;
      }
    ) => {
      state.USG[index]?.merge(pUSGData);
    },

    add_additional_listCtScan: (
      pIndex: number,
      pAdditionalData: IAdditionalFieldCom
    ) => {
      if (pAdditionalData) {
        state.CtScan[pIndex].additionalFieldList?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pAdditionalData);
          return p;
        });
      }
    },
    setCTSacn: (pCTScanData: ICtScanStore) => {
      if (pCTScanData) {
        state.CtScan?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pCTScanData);
          return p;
        });
      }
    },
    updateCTScan: (
      index: number,
      pCTScanData: {
        txt_caption?: string;
        ddl_gender_codes?: string;
        ddl_age_from_stream?: string;
        ddl_age_to_stream?: string;
        txt_age_from?: string;
        txt_age_to?: string;
        ddl_result_type?: string;
        swt_is_save_template?: boolean;
        swt_is_image_upload?: boolean;
        ck_free_text?: string;
        special_instruction_seq_num?: number | null;
      }
    ) => {
      state.CtScan[index]?.merge(pCTScanData);
    },
    add_additional_listText: (
      pIndex: number,
      pAdditionalData: IAdditionalFieldCom
    ) => {
      if (pAdditionalData) {
        state.TEXT[pIndex].additionalFieldList?.set(
          (p: IAdditionalFieldCom[]) => {
            if (p === undefined || p === null) {
              p = [];
            }
            p.push(pAdditionalData);
            return p;
          }
        );
      }
    },
    setText: (pTextData: ITextStore) => {
      if (pTextData) {
        state.TEXT?.set((p) => {
          if (p === undefined || p === null) {
            p = [];
          }
          p.push(pTextData);
          return p;
        });
      }
    },
    updateText: (
      index: number,
      pTextData: {
        txt_caption?: string;
        ddl_gender_codes?: string;
        ddl_age_from_stream?: string;
        ddl_age_to_stream?: string;
        txt_age_from?: string;
        txt_age_to?: string;
        ddl_result_type?: string;
        swt_is_save_template?: boolean;
        swt_is_image_upload?: boolean;
        ck_free_text?: string;
        special_instruction_seq_num?: number | null;
      }
    ) => {
      state.TEXT[index]?.merge(pTextData);
    },
  };
};
