export interface IHcsChartListItem {
  tooltip_1: string;
  tooltip_2: string;
  total_count: number;
  todays_count: number;
  total_cash_count: number;
  today_cash_count: number;
  total_cashless_count: number;
  today_cashless_count: number;
}

export interface IHcsStatistics01 {
  new_admission?: IHcsChartListItem;
  re_admission?: IHcsChartListItem;
  count_details?: {
    todays_cash_count?: number;
    todays_cashless_count?: number;
    total_cash_count?: number;
    total_cashless_count?: number;
  };
  title?: {
    total_admission_tooltip: string;
    todays_total_admission_tooltip: string;
    total_cash_tooltip: string;
    todays_cash_tooltip: string;
    total_cashless_tooltip: string;
    todays_cashless_tooltip: string;
  };
}

export interface IHcsDisStatistics01 {
  new_discharge?: IHcsChartListItem;
  re_discharge?: IHcsChartListItem;
  count_details?: {
    todays_cash_count?: number;
    todays_cashless_count?: number;
    total_cash_count?: number;
    total_cashless_count?: number;
  };
  title?: {
    total_discharge_tooltip: string;
    todays_total_discharge_tooltip: string;
    total_cash_tooltip: string;
    todays_cash_tooltip: string;
    total_cashless_tooltip: string;
    todays_cashless_tooltip: string;
  };
}

export interface IHcsBedItem {}

export interface IHcsBedStatistics01 {
  count_details?: IBedCountDetails;
  facility_list?: IBedFacilityList[];
  title?: IBedTitle;
}

export interface IBedCountDetails {
  in_use: number;
  in_use_tooltip: string;
  available: number;
  available_tooltip: string;
  under_construction: number;
  under_construction_tooltip: string;
  repair: number;
  repair_tooltip: string;
  others_count: number;
  others_tooltip: string;
}

export interface IBedFacilityList {
  facility_name: string;
  status: string;
  count: number;
}

export interface IBedTitle {
  total_bed_tooltip?: string;
}

export interface IAdmTabularView {
  first_time?: number;
  second_time?: number;
  third_time?: number;
  fourth_time?: number;
  fifth_time?: number;
  more_than_five_times?: number;
  total?: number;
}

export interface ICustomerCount {
  customer_id?: number;
  customer_name?: string;
  count?: number;
}
