import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IGroupTypeFormTabs {
	tab_group_type?: IGroupTypeFormTabDetails | undefined;
	tab_group_type_prw?: IGroupTypePrwFormTabDetails | undefined;
	tab_group_type_list?: IGroupTypeFormTabDetails | undefined;
	tab_group_type_list_prw?: IGroupTypePrwFormTabDetails | undefined;
	tab_gender?: IGroupTypeFormTabDetails | undefined;

}

export type IGroupTypeFormTabDetails = {
	columns?: IGroupTypeFormColumnDetails,

} & ISegmentTabs;

export type IGroupTypePrwFormTabDetails = {
	columns?: IGroupTypeFormColumnDetails,

} & ISegmentTabs;
export interface IGroupTypeFormColumnDetails {
	btn_add:ISegmentColumnValue;
	txt_sequence_no: ISegmentColumnValue;
	txt_line_code: ISegmentColumnValue
	txt_short_name: ISegmentColumnValue,
	txt_display_name: ISegmentColumnValue,
	txt_icon_path: ISegmentColumnValue,
	swt_status: ISegmentColumnValue,
	txt_print_name: ISegmentColumnValue,
	group_type_list: ISegmentColumnValue,
	ddl_uom: ISegmentColumnValue,
	special_instruction: ISegmentColumnValue
	entry_panel: ISegmentColumnValue
	ddl_gender_codes: ISegmentColumnValue
	txt_caption: ISegmentColumnValue
	txt_age_from: ISegmentColumnValue
	txt_age_to: ISegmentColumnValue
	ddl_age_to_stream: ISegmentColumnValue
	ddl_age_from_stream: ISegmentColumnValue
	edit_update: ISegmentColumnValue,
	tb_group_type_list:ISegmentColumnValue,
	txt_sequence_no_list: ISegmentColumnValue
	txt_test_display_name: ISegmentColumnValue
	txt_test_methology_name: ISegmentColumnValue,
	atc_test_component: ISegmentColumnValue,
	txt_result: ISegmentColumnValue
	ck_editor: ISegmentColumnValue,
	ref_range: ISegmentColumnValue,
	chk: ISegmentColumnValue;
	accordion: ISegmentColumnValue
	serial_no: ISegmentColumnValue,
	uom: ISegmentColumnValue
	action: ISegmentColumnValue;




}

