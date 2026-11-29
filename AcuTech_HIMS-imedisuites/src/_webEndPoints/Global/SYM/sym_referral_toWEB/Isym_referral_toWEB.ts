export interface IReferralToLocationWise {
    referral_to_location_id: number;
    referral_to_id: number;
    lab_name: string;
    items_based_on: string;
    product_family_ids: string;
    code: string;
    type: string;
    category: string;
    is_default: boolean;
    status: boolean;
}

export interface IReferralToPriceList {
    referral_to_price_list_id: number
    referral_to_location_id: number
    referral_to_id: number
    referral_location_name: string
    price_list_name: string
    price_list_display_name: any
    price_list_code: string
    price_list_type: string
    price_amount: any
    currency_code_id: any
    effective_date_from: string
    effective_date_to: any
    discount_allowed: string
    max_discount_allowed: number
}


export interface IGetReferralToItemsEP {
  referral_to_location_item_id: number;
  referral_to_location_id: number;
  item_id: number;
}

