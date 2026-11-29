import {
  IFilterValueTable,
  IRuleFilterValue,
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export type ISegmentCodes = "LINE_CHART" | "TABLE" | "PIE_CHART";
export type IFieldType = "tgl_btn_graphics" | "tgl_btn_table";

export interface IAdditonalProps {
  segment_code?: IFieldType;
  sequence: number;
  title: string;
  filter_option: IRuleFilterValue;
  columns?: ISegmentColumnValue[];
  default_mode: string;
  column_form_rule_id: number;
  tab_column_rule_id: number;
}

export interface IPatientDashFormRules {
  column_form_rule_id: number;
  form_name: string;
  display_name: string;
  tabs: ISegmentTabs[];
}

export type IDashboardTabDetails = {
  columns?: ISegmentColumnValue;
} & ISegmentTabs;

export interface ILayoutRes {
  column_form_rule_id: number;
  column_not_null: boolean;
  filter_values: IRuleFilterValue | null;
  column_rule_id: number;
  column_visibility: boolean;
  default_mode: string;
  display_name_1: string;
  tool_tip: string | null;
  is_header: boolean;
  is_tab: boolean;
  status_new: boolean;
  internal_control_id: string;
  internal_label_id: string;
  internal_tab_id: string | null;
  tab_name: string;
  sequence: number;
}

export interface ICountData {
  date: string;
  count: number;
}

export interface IChartListItem {
  count: number;
  chart_list: ICountData[];
}

export interface IStatistics01 {
  new_consult?: IChartListItem;
  revisit_consult?: IChartListItem;
  services?: IChartListItem;
  registration?: IChartListItem;
}
