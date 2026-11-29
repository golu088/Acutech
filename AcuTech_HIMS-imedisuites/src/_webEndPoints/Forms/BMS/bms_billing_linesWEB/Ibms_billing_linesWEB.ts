export interface IBillingLine {
    billing_line_id?: number,
    Billing_date?: string,
    item_name?: string,
    item_id: number,
    item_code: string,
    item_type: string,
    price_list_id: number,
    unit_price: number,
    uom_desc: string,
    price_status: string,
    overwrite_allowed: string,
    price_amount: number,
    difference_amount: number,
    effective_date_from: string,
    effective_date_to: string,
    new_price_list_id: number
}


export interface IInsertAdvanceBookingEP {
  json_receipt_details: string;
  json_other_details:string; 
  status: boolean;
  user_id: number;
  session_id?: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  org_id: number;
  json_filter?: string;
}