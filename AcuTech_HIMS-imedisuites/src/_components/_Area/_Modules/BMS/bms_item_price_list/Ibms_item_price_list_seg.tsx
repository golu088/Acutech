import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IItemPriceListTabs {
  tab_item_price_list?: IItemPriceListTabDetails | undefined;
}

export interface IItemPriceListColumnDetails {
  lbl_sl_no?: ISegmentColumnValue;
  lbl_price_list_code?: ISegmentColumnValue;
  lbl_price_list_display_name?: ISegmentColumnValue;
  lbl_price_list_name?: ISegmentColumnValue;
  lbl_status?: ISegmentColumnValue;
  lbl_edit?: ISegmentColumnValue;
}
export type IItemPriceListTabDetails = {
  columns?: IItemPriceListColumnDetails;
} & ISegmentTabs;
