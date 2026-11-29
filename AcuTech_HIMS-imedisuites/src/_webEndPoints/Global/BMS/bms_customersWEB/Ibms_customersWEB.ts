export interface ICustomer {
    tpa_reference_id: string;
    customer_id: number;
    customer_location_id: number;
    customer_number: string;
    customer_name: string;
    customer_description: string;
    customer_type_code: string;
    photo_base64: string;
    status: boolean;
    encounter_billed_to_id?: number;
    patient_sponsor_detail_reference_id?: string
    customer_code?: string;
    customer_location_name?: string;
}
export interface IGetCustomerItemDetailsEP {
  customer_item_id: number;
  customer_item_name: string;
  default_discount_percent: number;
  default_discount_amount: number;
  discount_allowed: boolean;
}
