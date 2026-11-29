import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface INumericClubFormTabs {
	tab_numeric_club?: INumericClubFormTabDetails | undefined;

}

export type INumericClubFormTabDetails = {
	columns?: INumericClubFormColumnDetails,

} & ISegmentTabs;

export type IGroupTypePrwFormTabDetails = {
	columns?: INumericClubFormColumnDetails,

} & ISegmentTabs;
export interface INumericClubFormColumnDetails {
	txt_caption: ISegmentColumnValue;
	txt_age_from: ISegmentColumnValue;
	txt_age_to: ISegmentColumnValue;
	ddl_age_from_stream: ISegmentColumnValue;
	ddl_age_to_stream: ISegmentColumnValue;
	ddl_gender_codes: ISegmentColumnValue;
	txt_seq_no: ISegmentColumnValue;
	ddl_test_component_group: ISegmentColumnValue;
	txt_group_display_name: ISegmentColumnValue;
	atc_test_component: ISegmentColumnValue;
	txt_print_name: ISegmentColumnValue;
	txt_display_name: ISegmentColumnValue;
	txt_test_methodology: ISegmentColumnValue,
	btn_formula: ISegmentColumnValue,
	btn_add_update: ISegmentColumnValue;
	club_list: ISegmentColumnValue;
	txt_component_display_name: ISegmentColumnValue;
	txt_component_print_name: ISegmentColumnValue;
	txt_group_methodology: ISegmentColumnValue;
	swt_status: ISegmentColumnValue;
	special_instruction: ISegmentColumnValue
	entry_panel: ISegmentColumnValue
	lbl_seq_no?: ISegmentColumnValue
	lbl_test_component_group?: ISegmentColumnValue
	lbl_test_component?: ISegmentColumnValue
	lbl_display_name?: ISegmentColumnValue
	lbl_print?: ISegmentColumnValue
	lbl_methodology?: ISegmentColumnValue
	lbl_status?: ISegmentColumnValue
	lbl_action?: ISegmentColumnValue
}
