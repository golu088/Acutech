import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface INumericGroupFormTabs {
	tab_numeric_group?: INumericGroupFormTabDetails | undefined;
	tab_numeric_group_prw?: IGroupTypePrwFormTabDetails | undefined;
}

export type INumericGroupFormTabDetails = {
	columns?: INumericGroupFormColumnDetails,

} & ISegmentTabs;

export type IGroupTypePrwFormTabDetails = {
	columns?: INumericGroupFormColumnDetails,

} & ISegmentTabs;
export interface INumericGroupFormColumnDetails {
	txt_caption: ISegmentColumnValue;
	txt_age_from: ISegmentColumnValue;
	txt_age_to: ISegmentColumnValue;
	ddl_age_from_stream: ISegmentColumnValue;
	ddl_age_to_stream: ISegmentColumnValue;
	ddl_gender_codes: ISegmentColumnValue;
	txt_seq_no: ISegmentColumnValue;
	atc_test_component: ISegmentColumnValue;
	txt_print_name: ISegmentColumnValue;
	txt_display_name: ISegmentColumnValue;
	txt_test_methodology: ISegmentColumnValue,
	btn_formula: ISegmentColumnValue,
	btn_add_update: ISegmentColumnValue;
	numeric_list: ISegmentColumnValue;
	swt_action: ISegmentColumnValue;
	btn_verify: ISegmentColumnValue;
	btn_ok: ISegmentColumnValue;
	btn_close: ISegmentColumnValue;
	btn_clear_formula: ISegmentColumnValue;
	txt_display_formula: ISegmentColumnValue;
	serial_no: ISegmentColumnValue;
	ref_range: ISegmentColumnValue;
	accordion: ISegmentColumnValue;
	special_instruction: ISegmentColumnValue
	entry_panel: ISegmentColumnValue
	lbl_seq_no?: ISegmentColumnValue
	lbl_test_component?: ISegmentColumnValue
	lbl_display_name?: ISegmentColumnValue
	lbl_print?: ISegmentColumnValue
	lbl_methodology?: ISegmentColumnValue
	lbl_status?: ISegmentColumnValue
	lbl_action?: ISegmentColumnValue
}
