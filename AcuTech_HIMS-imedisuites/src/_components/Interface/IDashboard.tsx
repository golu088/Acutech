import {
  IRuleFilterValue,
  ISegmentColumnValue,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { Layout } from "react-grid-layout";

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

export interface IAdditonalProps {
  segment_code?: string;
  sequence: number;
  title: string;
  filter_option: IRuleFilterValue;
  columns?: ISegmentColumnValue[];
  default_mode: string;
  column_form_rule_id: number;
  tab_column_rule_id: number;
}

export type ICustomLayout = Layout & IAdditonalProps;
