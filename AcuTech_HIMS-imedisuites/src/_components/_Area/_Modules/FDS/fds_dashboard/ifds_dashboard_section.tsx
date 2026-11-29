import {
  IRuleFilterValue,
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export type ISegmentCodes = "LINE_CHART" | "TABLE" | "PIE_CHART";
export type IFieldType = "tgl_btn_graphics" | "tgl_btn_table";

export interface IFdsDashFormRules {
  column_form_rule_id: number;
  form_name: string;
  display_name: string;
  tabs: ISegmentTabs[];
}

export type IFdsDashboardColumnList = {
  columns?: ISegmentColumnValue[];
} & ISegmentTabs;

export type IFdsDashboardTabDetails = {
  columns?: IFdsDashboardColumnDetails;
} & ISegmentTabs;

export interface IFdsDashboardColumnDetails {
  lbl_total_registration: ISegmentColumnValue;
  lbl_todays_registration: ISegmentColumnValue;
  lbl_new_consultation: ISegmentColumnValue;
  lbl_revisit_consultation: ISegmentColumnValue;
  lbl_total_cabin: ISegmentColumnValue;
  lbl_total_consult: ISegmentColumnValue;
  lbl_cabin_in_use: ISegmentColumnValue;
  lbl_cash: ISegmentColumnValue;
  lbl_cashless: ISegmentColumnValue;
  lbl_new_admission: ISegmentColumnValue;
  lbl_re_admission: ISegmentColumnValue;
  lbl_in_use: ISegmentColumnValue;
  lbl_available: ISegmentColumnValue;
  lbl_under_maintain: ISegmentColumnValue;
  lbl_repair: ISegmentColumnValue;
  lbl_others: ISegmentColumnValue;
  lbl_tot_adm_count: ISegmentColumnValue;
  lbl_first_time: ISegmentColumnValue;
  lbl_second_time: ISegmentColumnValue;
  lbl_fourth_time: ISegmentColumnValue;
  lbl_fifth_time: ISegmentColumnValue;
  lbl_more_then_five_time: ISegmentColumnValue;
  lbl_third_time: ISegmentColumnValue;
  lbl_caption_1: ISegmentColumnValue;
  lbl_caption_2: ISegmentColumnValue;
  lbl_serial_number: ISegmentColumnValue;
  lbl_company_name: ISegmentColumnValue;
  lbl_number_of_admission: ISegmentColumnValue;
  lbl_total_number_of_admission: ISegmentColumnValue;
  lbl_consultaion_amt: ISegmentColumnValue;
  lbl_pathology_amt: ISegmentColumnValue;
  lbl_radiology_amt: ISegmentColumnValue;
  lbl_other_amt: ISegmentColumnValue;
  lbl_opd_total: ISegmentColumnValue;
  lbl_col_opd: ISegmentColumnValue;
  lbl_col_ipd: ISegmentColumnValue;
  lbl_col_casualty: ISegmentColumnValue;
  lbl_row_cash: ISegmentColumnValue;
  lbl_row_cashless: ISegmentColumnValue;
  lbl_row_total: ISegmentColumnValue;
  lbl_total_receipt: ISegmentColumnValue;
  lbl_new_discharge: ISegmentColumnValue;
  lbl_re_visit_discharge: ISegmentColumnValue;
  lbl_total_number_of_discharge: ISegmentColumnValue;
  lbl_total_dis_count: ISegmentColumnValue;
}

export interface IFdsCountData {
  date: string;
  count: number;
}

export interface IFdsChartListItem {
  total_count?: number;
  tooltip_1?: string;
  tooltip_2?: string;
  todays_count?: number;
  chart_list?: IFdsCountData[];
}

export interface IFdsStatistics01 {
  tab_new_registration?: IFdsChartListItem;
  tab_new_consultation?: IFdsChartListItem;
  tab_revisit_consultation?: IFdsChartListItem;
  tab_cabin?: {
    cabin_in_use: number;
    total_cabin: number;
  };
  title?: {
    total_consultation_tooltip: string;
    todays_total_consult_tooltip: string;
  };
}
