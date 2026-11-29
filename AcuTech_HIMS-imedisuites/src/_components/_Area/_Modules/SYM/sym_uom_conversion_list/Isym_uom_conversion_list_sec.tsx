import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMConversionListTabs {
    tab_uom_conversion_list?: IUomConversionListTabDetails | undefined;
}

export interface IUomConversionListColumnDetails {
    lbl_sl_no?: ISegmentColumnValue;
    lbl_uom_group?: ISegmentColumnValue;
    lbl_from_uom_code?: ISegmentColumnValue;
    lbl_to_uom_code?: ISegmentColumnValue;
    lbl_conversion_value?: ISegmentColumnValue;
    lbl_reverse_conversion_value?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
}
export type IUomConversionListTabDetails = {
    columns?: IUomConversionListColumnDetails

} & ISegmentTabs;
