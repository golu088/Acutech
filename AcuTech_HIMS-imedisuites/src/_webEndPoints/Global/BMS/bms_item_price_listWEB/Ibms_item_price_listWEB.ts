export interface IUom {
  uom_id: number;
  uom_code: string;
  display_name: string;
  uom_type: "primary" | "secondary";
  minimum_sale_quantity: number;
  maximum_sale_quantity: number;
}

export interface IGetBillingPriceListDetailsEP {
  price_list_id: number;
  price_list_name: string;
  price_list_type: string;
  package_amount: number | null;
  item_price_list_id: number;
  price_list_effective_date_from: string;
  price_list_date_to: string | null;
  price_list_discount_allowed: boolean;
  price_list_max_discount_allowed: number | null;
  item_id: number;
  item_code: string;
  price_uom_id: number;
  overwrite_allowed: "Y" | "N";
  uom_code: string;
  price_amount: number;
  effective_date_from: string;
  effective_date_to: string | null;
  item_name: string;
  item_type: string | null;
  department_id: number;
  doctor_required: string | null;
  saleable_item: "Y" | "N";
  department_name: string;
  status: string;
  installation_id: number;
  uom_list: IUom[];
  doctor_full_fee_flag?: "N" | "Y";
  package_for_ipd:boolean;
  package_for_opd:boolean;

  
}
