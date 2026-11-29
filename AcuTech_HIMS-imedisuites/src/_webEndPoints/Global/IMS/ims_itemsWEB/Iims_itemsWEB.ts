
export interface IGetConsultationItemByDepartmentEP {
  employee_id: number;
  department_id: number;
  employee_name: string;
  item_id: number;
  item_name: string;
  fee_type: string;
}

export interface IGetItemBatchEP {
  batch_number: string;
  system_item_lot_number: string;
}


export interface IGetItemPriceBasedOnUomEP {
  item_id: number;
  item_lot_number_1: string;
  item_lot_number: string;
  primary_uom_id: number;
  avail_qty: number;
  total_avail_qty: number;
  secondary_uom_id: number;
  MRP: number;
  company_id: number;
  exp_date: string;
  exp_date1: string;
  transaction_uom_id: number;
  company_name: string;
  company_code: string;
  current_uom_name: string;
  market_price: number;
  mrp_price: number;
  uom_avail_qty: number;
  total_uom_avalable_quantity: number;
  system_item_lot_number: string;
  tax_percent: number;
  ap_tax_code_id: number;
  ap_tax_code_detail_id: number;
  sgst_per: number;
  cgst_per: number;
  igst_per: number;
  base_amount: number;
  base_amount_price: number;
	primary_base_amount: number;
}

export interface IGetMedicineBatchListEP {
  item_id: number;
  item_name: string;
  error_message?: string;
  ref: string;
  item_lot_number_1: string;
  item_lot_number: string;
  primary_uom_id: number;
  avail_qty: number;
  total_avail_qty: number;
  secondary_uom_id: number;
  MRP: number;
  company_id: number;
  exp_date: string;
  exp_date1: string;
  transaction_uom_id: number;
  company_name: string;
  company_code: string;
  market_price: number;
  mrp_price: number;
  uom_avail_qty: number;
  total_uom_avalable_quantity: number;
  system_item_lot_number: string;
  tax_percent: number;
  base_amount: number;
  unit_base_amount: number;
  total_tax_sum: number;
  unit_total_tax: number;
  cgst_code: string;
  cgst_per: number;
  sgst_code: string;
  sgst_per: number;
  igst_code: string;
  igst_per: number;
  out_uom_id: number;
  req_qty: number;
  uom_conversion_value: number;
  uom_id: number;
}

export interface IGetExpiredMedicineBatchListEP {
  item_id: number;
  item_name: string;
  item_lot_number_1: string;
  item_lot_number: string;
  primary_uom_id: number;
  avail_qty: number;
  total_avail_qty: number;
  secondary_uom_id: number;
  MRP: number;
  company_id: number;
  exp_date: string;
  exp_date1: string;
  transaction_uom_id: number;
  company_name: string;
  company_code: string;
  market_price: number;
  mrp_price: number;
  uom_avail_qty: number;
  total_uom_avalable_quantity: number;
  system_item_lot_number: string;
  tax_percent: number;
  base_amount: object;
  unit_base_amount: object;
  total_tax_sum: number;
  unit_total_tax: number;
  cgst_code: string;
  cgst_per: number;
  sgst_code: string;
  sgst_per: number;
  igst_code: object;
  igst_per: number;
}

