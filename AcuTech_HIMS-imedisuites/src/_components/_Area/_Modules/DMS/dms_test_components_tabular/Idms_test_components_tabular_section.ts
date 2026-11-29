import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface ITabularComponentsFormTabs{
    tab_tabular_header?:ITabularComponentsFormTabsDetails;
    tab_tabular_header_list?:ITabularComponentsListTabsDetails;
    tab_tabular_header_preview?:ITabularComponentsPreviewTabsDetails;
    tab_tabular_header_grid?:ITabularComponentsGridTabsDetails;
}
export interface ITabularComponentsFormDetails{
    txt_tabular_code?:ISegmentColumnValue,
    txt_set_of?:ISegmentColumnValue,
    swt_status?:ISegmentColumnValue,
    txt_table_caption?:ISegmentColumnValue,
    txt_no_of_rows?:ISegmentColumnValue,
    txt_no_of_columns?:ISegmentColumnValue,
    ddl_gender_codes?:ISegmentColumnValue,
    txt_age_from?:ISegmentColumnValue,
    ddl_age_from_stream?:ISegmentColumnValue,
    txt_age_to?:ISegmentColumnValue,
    ddl_age_to_stream?:ISegmentColumnValue,
    txt_comment?:ISegmentColumnValue,
    atc_test_component_id?:ISegmentColumnValue,
}
export type ITabularComponentsFormTabsDetails={
    columns?:ITabularComponentsFormDetails;
}& ISegmentTabs;
export interface ITabularComponentsListDetails{
    tbl_series_number?:ISegmentColumnValue,
    tbl_tabular_code?:ISegmentColumnValue,
    tbl_gender_code?:ISegmentColumnValue
}
export type ITabularComponentsListTabsDetails={
    columns?:ITabularComponentsListDetails;
}& ISegmentTabs;
export interface ITabularComponentsPreviewDetails{
}
export type ITabularComponentsPreviewTabsDetails={
    columns?:ITabularComponentsPreviewDetails;
}& ISegmentTabs;
export interface ITabularComponentsGridDetails{
    tbl_series_no:ISegmentColumnValue,
    tbl_row_position:ISegmentColumnValue,
    tbl_column_position:ISegmentColumnValue,
    tbl_column_name:ISegmentColumnValue,
    tbl_status:ISegmentColumnValue,
    tbl_font_style:ISegmentColumnValue,
    tbl_column_value:ISegmentColumnValue,
    tbl_is_editable:ISegmentColumnValue,
}
export type ITabularComponentsGridTabsDetails={
    columns?:ITabularComponentsGridDetails;
}& ISegmentTabs;
export interface IGridDetails{
    uid:string;
    series_no:number |string |null;
    row_position:number,
    column_position:number,
    column_name:string,
    status:boolean,
    font_style:string,
    column_value:string,
    is_editable:boolean,
    tabular_header_id:number,
    tabular_line_id:number,
    test_component_id:string|number;
    isValid:boolean;
}
export interface IformData{
    tabular_code:string |number;
    set_of:string;
    table_caption:string;
    no_of_rows:string;
    no_of_columns:string;
    gender_codes:string;
    age_from:string|null;
    age_from_stream:string;
    comment:string;
    age_to:string|null;
    age_to_stream:string;
    status:boolean;
    test_component_id:string|number;
}
export  interface Root {
    tabular_header_id: number
    test_component_id: number
    tabular_code: string
    gender_codes: string
    table_caption: string
    test_component_print_name: string
    set_of: string
    no_of_rows: string
    no_of_columns: string
    age_from: string
    age_from_stream: string
    age_to: string
    age_to_stream: string
    status: boolean
  }
  export interface IProps {
    tabularHeaderId: number|null;
    testComponentId: number|null;
  }
  export type IFData={
    isValidated:boolean;
    param:IformData;
  }
  export type IGData={
    validated:boolean;
    rowData:IGridDetails;
  }
  export type Iform = {
    getData(): IFData;
    crearAll(): boolean;
  };
  export type IGrid={
    getData(): IGData;
    crearAll(): boolean;
  }
  export type IList={
    refresh():Promise<Root>;
  }
  export interface IFormData{
    tabular_code:string,
    gender_codes:string,
    test_component_print_name:string|undefined,
    table_caption:string,
    test_component_id:string,
    age_from:string,
    age_from_stream:string,
    age_to:string,
    age_to_stream:string,
    no_of_columns:string,
    no_of_rows:string,
    set_of:string,
    status:boolean|undefined,
    comment:string,
  }
  export  interface IFormdefaultValue{
    txt_comment: string
    txt_tabular_code:string,
    txt_set_of:string,
    txt_table_caption:string,
    txt_no_of_rows:string,
    txt_no_of_columns:string,
    ddl_gender_codes:string[],
    txt_age_from:string|null,
    ddl_age_from_stream:string,
    txt_age_to:string|null,
    ddl_age_to_stream:string,
    atc_test_component_id:Itype | null,
    swt_status:boolean|undefined,
}
export  interface Itype{
    test_component_id?:number,
    test_component_code?:string,
    test_component_print_name?:string,
}
export interface IGridField {
  uid:string;
    tabular_header_id:number|null;
    tabular_line_id: number|null;
    series_no:number |string |null;
    row_position: number | null;
    column_position: number | null;
    is_editable: boolean | null;
    column_name: string | null;
    column_value: string | null;
    font_style:  string;
    status: boolean | null;
  }
  export interface IRCNames{
    noOfRows:number,
    noOfColumns:number
    caption:string
}
export interface IApiListType{
    value:number,
    description:number,
    quick_code_set_id:number,
    quick_code_value_id:number
}
export interface IGenderListType{
  value:string,
  description:string,
  quick_code_set_id:number,
  quick_code_value_id:number
}
export type Iids={
  tabularHeaderId: number;
  testComponentId: number;
} 
export type ILoadings={
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
}
export interface IListData{
  tabular_code:number |string | null,
  gender_codes:string  | null,
  test_component_print_name:string |null,
  tabular_header_id:number;
  test_component_id:number;
}