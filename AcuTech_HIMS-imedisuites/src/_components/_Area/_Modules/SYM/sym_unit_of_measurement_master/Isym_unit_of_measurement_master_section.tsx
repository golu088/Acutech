import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMMasterTabs {
    tab_uom_master?: IUomMasterTabDetails | undefined;
    tab_uom_master_playground?: IUomMasterTabDetails | undefined;
}

export interface IUomMasterColumnDetails {
    ddl_uom_group?: ISegmentColumnValue;
    txt_uom_code?: ISegmentColumnValue;
    txt_uom_name?: ISegmentColumnValue;
    txt_uom_display_name?: ISegmentColumnValue;
    txt_uom_value?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    swt_convert_to_unit: ISegmentColumnValue,
    txt_from_uom: ISegmentColumnValue,
    ddl_to_uom: ISegmentColumnValue,
    ddl_uom: ISegmentColumnValue,
    btn_preview_all: ISegmentColumnValue,
    btn_preview: ISegmentColumnValue
}
export type IUomMasterTabDetails = {
    columns?: IUomMasterColumnDetails

} & ISegmentTabs;
