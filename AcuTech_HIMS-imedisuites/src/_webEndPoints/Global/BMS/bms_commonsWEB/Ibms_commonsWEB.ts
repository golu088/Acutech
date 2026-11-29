export interface Icity {
    id: number
    value: string
    code: string
}

export interface IBMSCommonValue {
    id: number
    value: string
    code: string
}

export interface IAddressType {
  address_type_id: number;
  address_type_code: string;
  description: string;
}


export interface IGetTooltipByBillLineIdEP {
  billing_discount_id: number;
  discount_type_id: number;
  discount_type_code: string;
  discount_type_name: string;
  discount_rate_percent: number;
  discount_amount: number;
}

