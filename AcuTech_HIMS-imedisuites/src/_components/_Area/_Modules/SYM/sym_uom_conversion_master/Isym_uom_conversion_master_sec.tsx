import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMConversionMasterTabs {
    tab_uom_conversion_master?: IUomConversionMasterTabDetails | undefined;
    tab_uom_conversion_master_playground?: IUomConversionMasterTabDetails | undefined;
}

export interface IUomConversionMasterColumnDetails {
    ddl_uom_group?: ISegmentColumnValue;
    ddl_from_uom_code?: ISegmentColumnValue;
    ddl_to_uom_code?: ISegmentColumnValue;
    txt_conversion_value?: ISegmentColumnValue;
    txt_reverse_conversion_value?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    txt_from_uom: ISegmentColumnValue,
    ddl_to_uom: ISegmentColumnValue,
    ddl_uom: ISegmentColumnValue,
    btn_preview_all: ISegmentColumnValue,
    btn_preview: ISegmentColumnValue,
    ddl_uom_group_preview: ISegmentColumnValue
}
export type IUomConversionMasterTabDetails = {
    columns?: IUomConversionMasterColumnDetails

} & ISegmentTabs;
