import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ICultureListTabs {
    tab_culture_list?: ICultureListTabDetails | undefined;
    tab_new_list?: ICultureListTabDetails | undefined;
}

export interface ICultureListColumnDetails {
    lbl_sl: ISegmentColumnValue,
    lbl_culture_code: ISegmentColumnValue,
    lbl_test_component_print_name: ISegmentColumnValue,
    lbl_status: ISegmentColumnValue,
    lbl_action: ISegmentColumnValue,
    btn_new_list:ISegmentColumnValue,
}
export type ICultureListTabDetails = {
    columns?: ICultureListColumnDetails
} & ISegmentTabs;
interface IListApiData {
	test_component_id: number,
	status: boolean,
	test_component_print_name: string,
	culture_code: number,
	culture_test_header_id: number


}
export interface IProps {
    cultureTestList:IListApiData[],
    tab_culture_list: ICultureListTabDetails | undefined;
    tab_new_list?: ICultureListTabDetails | undefined;
}
