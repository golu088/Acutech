import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IPriceListFormTabs {
  tab_price_list_entry_form?: IPriceListFormTabsDetails;
  tab_item_price_list_setup?: IPriceListSetupFilterTabsDetails;
  tab_item_setup_price_templete?: ISetupPriceTempleteTabsDetails;
  tab_item_setup_price?: ISetupPriceTabsDetails;
  tab_item_setup_entry_form?: ISetupEntryTabsDetails;
  tab_copy_price_list?: ICopyPriceListTabsDetails;
}

export interface ICopyPriceListDetails {
  ddl_existing_price_list_name?: ISegmentColumnValue;
  txt_new_price_list_name?: ISegmentColumnValue;
  swt_include_org_assignments?: ISegmentColumnValue;
  dt_effective_date_from?: ISegmentColumnValue;
  tgl_price_affect?: ISegmentColumnValue;
  txt_change_percent?: ISegmentColumnValue;
  tgl_item_status?: ISegmentColumnValue;
  txt_new_price_list_id?: ISegmentColumnValue;
  ddl_overwrite?: ISegmentColumnValue;
  ddl_facility?: ISegmentColumnValue;
  btn_close?: ISegmentColumnValue;
  btn_copy?: ISegmentColumnValue;
}
export type ICopyPriceListTabsDetails = {
  columns?: ICopyPriceListDetails;
} & ISegmentTabs;

export interface ISetupEntryDetails {
  price_uom_id?: ISegmentColumnValue;
  price_amount?: ISegmentColumnValue;
  is_discount_allowed?: ISegmentColumnValue;
  max_discount_allowed?: ISegmentColumnValue;
  ddl_overwrite?: ISegmentColumnValue;
  effective_date_from?: ISegmentColumnValue;
  effective_date_to?: ISegmentColumnValue;
  status_new?: ISegmentColumnValue;
}
export type ISetupEntryTabsDetails = {
  columns?: ISetupEntryDetails;
} & ISegmentTabs;

export interface IPriceListFormDetails {
  txt_price_list_code?: ISegmentColumnValue;
  txt_price_list_display_name?: ISegmentColumnValue;
  txt_price_list_id?: ISegmentColumnValue;
  txt_price_list_name?: ISegmentColumnValue;
  txt_description?: ISegmentColumnValue;
  swt_default_discount_allow?: ISegmentColumnValue;
  txt_default_discount_percentage?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;
}
export type IPriceListFormTabsDetails = {
  columns?: IPriceListFormDetails;
} & ISegmentTabs;
export interface IPriceListSetupFilterDetails {
  ddl_department_group?: ISegmentColumnValue;
  ddl_department?: ISegmentColumnValue;
  ddl_sort_by?: ISegmentColumnValue;
  tgl_btn_view?: ISegmentColumnValue;
  txt_search_key?: ISegmentColumnValue;
  btn_search?: ISegmentColumnValue;
  lbl_series_no?: ISegmentColumnValue;
  lbl_item_details?: ISegmentColumnValue;
  lbl_uom_details?: ISegmentColumnValue;
  txt_default?: ISegmentColumnValue;
}
export type IPriceListSetupFilterTabsDetails = {
  columns?: IPriceListSetupFilterDetails;
} & ISegmentTabs;

export interface ISetupPriceTempleteDetails {
  lbl_item_name?: ISegmentColumnValue;
  lbl_item_display_name?: ISegmentColumnValue;
  lbl_item_code?: ISegmentColumnValue;
  lbl_department_group?: ISegmentColumnValue;
  lbl_department?: ISegmentColumnValue;
  lbl_primary_uom?: ISegmentColumnValue;
  lbl_ipd_saleable?: ISegmentColumnValue;
  lbl_opd_saleable?: ISegmentColumnValue;
}
export type ISetupPriceTempleteTabsDetails = {
  columns?: ISetupPriceTempleteDetails;
} & ISegmentTabs;
export interface ISetupPriceDetails {
  btn_current?: ISegmentColumnValue;
  btn_past?: ISegmentColumnValue;
  btn_future?: ISegmentColumnValue;
  lbl_serial_no?: ISegmentColumnValue;
  txt_uom?: ISegmentColumnValue;
  txt_rate?: ISegmentColumnValue;
  swt_discount_allowed?: ISegmentColumnValue;
  txt_discount_percentage?: ISegmentColumnValue;
  dt_start_date?: ISegmentColumnValue;
  dt_end_date?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;
  ddl_overwrite?: ISegmentColumnValue;
}
export type ISetupPriceTabsDetails = {
  columns?: ISetupPriceDetails;
} & ISegmentTabs;
export interface IItemPriceformData {
  reference_id: string;
  txt_price_list_code: string | null;
  txt_price_list_display_name: string | null;
  txt_price_list_id: number | null;
  txt_price_list_name: string | null;
  txt_description: string | null;
  swt_default_discount_allow: boolean;
  txt_default_discount_percentage: number | null;
  swt_status: boolean;
  price_org_assignment_id: number;
}
export interface IIPSetupformData {
  ddl_department_group: string[];
  ddl_department: string[];
  ddl_sort_by: string;
  tgl_btn_view: string;
  txt_search_key: string;
}
export type IPFData = {
  isValidated: boolean;
  param: IItemPriceformData;
};
export type IPSetData = {
  validated: boolean;
  param: { selectedData: Idata[]; validated: boolean };
};
export type IPriceform = {
  getData(): IPFData;
  crearAll(): boolean;
};

export type IPriceSetupform = {
  getData(): IPSetData;
  crearAll(): boolean;
  refresh(): Promise<Idata>;
  refreshpopup(): Promise<IPopFacility>;
};
export type IPLLoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
export interface IPLGridSetup {
  reference_id: string;
  series_no: number;
  item_id: string | null;
  item_display_name: string | null;
  primary_uom_id: string | number | null;
  item_code: string | null;
  item_name: string | null;
  uom_code: string | null;
  uom_display_name: string | null;
  Default: string;
  OPD: string;
  ICU: string;
  NICU: string;
  AC_DELUXE_ROOM: string;
  CASUALTY: string;
  DELUXE_PRIVATE_CABIN: string;
  ECONOMY_BED: string;
  Emergency: string;
  GENERAL_BED: string;
  HDU: string;
  PRIVATE_CABIN: string;
  SEMI_PRIVATE: string;
  TWIN_SHARING_NON_AC: string;
  VR_Bed: string;
  department_display_name: string | null;
  department_name: string | null;
  uom_group_name: string | null;
}
export interface IClickFacility {
  data: IPLGridSetup;
  param: {
    facility_id: string;
    facility_code: keyof IPLGridSetup;
  };
}

export interface IPopupGrid {
  reference_id: string;
  serial_no: number;
  item_id: number;
  item_price_list_id: number;
  price_uom_id: string | number;
  price_amount: string | null | number;
  is_discount_allowed: boolean;
  max_discount_allowed: string | null;
  ddl_overwrite: string | null | number;
  effective_date_from: Date | string | null;
  effective_date_from_v: Date | string | null;
  effective_date_to: Date | string | null;
  effective_date_to_v: Date | string | null;
  status_new: boolean;
  tense: string;
}

export interface IpopupReData {
  item_price_id: number;
  item_id: number;
  facility_id: number;
  price_list_id: number;
  newData: IPopupGrid[];
}
export interface IFacilities {
  reference_id: string;
  item_price_list_id: number;
  facility_id: number;
  facility_code: string | undefined;
  txt_price: number;
  ddl_uom: string | number;
  swt_discount_allowed: boolean;
  txt_discount_percentage: string | number | null;
  ddl_overwrite: string | number | null;
  dt_start_date: Date | string | null;
  dt_end_date: Date | string | null;
  swt_status: boolean;
}
export interface IList {
  effective_date_from: string | number | Date;
  effective_date_to: string | number | Date;
  price_list_code: string | null;
  price_list_display_name: string | null;
  price_list_id: number;
  price_list_name: string;
  status: boolean;
}
export type IPopData = {
  getData(): IPDataData;
  refresh(): Promise<IPopupGrid>;
  getpopEntryData(): IPEntry;
};
export type INavRef = {
  refresh(): Promise<IList>;
};
export type IPDataData = {
  validated: boolean;
  rowData: IPopupGrid[];
};
export interface ISegIds {
  price_list_reference_id: string;
  price_list_id: number | null;
}
export interface Idata {
  reference_id: String;
  price_list_reference_id: String | null;
  price_list_id: Number | null;
  item_id: Number;
  lbl_item_name: String | null | undefined;
  primary_uom_id: String | null | number | undefined;
  facilities: IFacilities[] | undefined;
}
export interface IFacilityCodeName {
  AC_DELUXE_ROOM: Number | null;
  CASUALTY: Number | null;
  DELUXE_PRIVATE_CABIN: Number | null;
  ECONOMY_BED: Number | null;
  Emergency: Number | null;
  GENERAL_BED: Number | null;
  HDU: Number | null;
  ICU: Number | null;
  NIC: Number | null;
  PRIVATE_CABIN: Number | null;
  SEMI_PRIVATE: Number | null;
  TWIN_SHARING_NON_AC: Number | null;
  VR_Bed: Number | null;
  Default: Number | null;
  OPD: Number | null;
}
export interface IPopFacility {
  item_id: number;
  item_name: string | null;
  item_code: string | null;
  display_name: string | null;
  department_group_name: string | null;
  department_name: string | null;
  uom_code: string | null;
  primary_uom_id: number | null;
  is_ipd_saleable: string | null;
  is_opd_saleable: string | null;
  tense_with_data: IPopupGrid[];
}
export interface UnitOfMeasurement {
  uom_id: number;
  uom_group_id: number;
  uom_code: string;
  uom_desc: string;
  value: number;
  conv_allow: number;
  uom_group_code: string;
  uom_display_name: string;
}
export interface QuickCode {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
}
export interface IpopEntry {
  getData(): IPEntry;
}
export interface IPEntry {
  isValidated: boolean;
  param: IPopupGrid;
}
