export interface Icity {
    price_list_id: number
    price_list_name: string

}


export interface IGetPriceListDetailsEP {
  price_list_id: number;
  price_list_name: string;
  price_list_code: string;
  price_list_type: string;
  package_amount: string;
  price_list_effective_date_from: string;
  price_list_date_to: string;
  price_list_discount_allowed: string;
  price_list_max_discount_allowed: string;
  item_id: number;
  item_code: string;
  price_uom_id: number;
  overwrite_allowed: string;
  uom_code: string;
  price_amount: number;
  effective_date_from: string;
  effective_date_to: string;
  discount_allowed: string;
  max_discount_allowed: string;
  item_name: string;
  item_type: string;
  department_id: number;
  doctor_required: string;
  saleable_item: string;
  department_name: string;
  status: string;
  installation_id: number;
  item_price_list_id: number;
}

export interface IGetPriceItemAgainstPriceListEP {
  item_id: number;
  facility_id: number;
  item_code:string;
  customer_item_name:string;
}
