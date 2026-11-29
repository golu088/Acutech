import { IFacilities } from './../../../../_components/_Area/_Modules/BMS/bms_item_price_list_entry_form/Ibms_item_price_list_entry_form';
export interface IMedicine {
    company_code: string,
    company_id: number,
    company_name: string,
    status: boolean | null
}

export interface IFacilityType {
  facility_id: number;
  facility_code: string;
  facility_name: string;
}