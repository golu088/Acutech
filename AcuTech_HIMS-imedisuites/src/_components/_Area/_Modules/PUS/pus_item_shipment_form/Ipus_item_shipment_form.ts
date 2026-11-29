import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IShipmentItemWithUom {
  id?: number;
  item_id?: number;
  doctor_id?: number;
  product_family_id?: number;
  item_name: string;
  item_description: string | undefined | null;
  uom_list?: IItemUomList[];
  uom_conversion_allowed: string | undefined | null;
  item_type: string | undefined | null;
  stockable_item: string | "Y" | "N" | undefined | null;
  saleable_item: string | undefined | null;
  internal_order_item: string | undefined | null;
  consumable_item: string | undefined | null;
  service_item: string | undefined | null;
  drug_item: string | undefined | null;
  bom_item: string | undefined | null;
  catalog_item: string | undefined | null;
  asset_item: string | undefined | null;
  warrantable_item: string | undefined | null;
  maintenance_required: string | undefined | null;
  maintenance_frequency: string | undefined | null;
  lot_control: string | undefined | null;
  serial_number_control: string | undefined | null;
  self_life_control: string | undefined | null;
  maximum_qty_level: number | undefined | null;
  mimimum_qty_level: number | undefined | null;
  critical_qty_level: number | undefined | null;
  reorder_qty_level: number | undefined | null;
  inventory_location_required: string | undefined | null;
  bin_info_required: string | undefined | null;
  ar_taxable_item: string | undefined | null;
  ap_taxable_item: string | undefined | null;
  purchasable_item: string | undefined | null;
  Quotation_required: string | undefined | null;
  quality_control_required: string | undefined | null;
  Individual_qa_required: string | undefined | null;
  inspection_approval_required: string | undefined | null;
  maximum_order_qty: number | undefined | null;
  minimum_order_qty: number | undefined | null;
  receipt_required: string | undefined | null;
  days_early_receipt_allowed: string | undefined | null;
  days_late_receipt_allowed: string | undefined | null;
  receipt_tolerance_plus: string | undefined | null;
  receipt_tolerance_minus: string | undefined | null;
  weight: string | undefined | null;
  height: string | undefined | null;
  volume: string | undefined | null;
  dimensions_length: number | undefined | null;
  dimensions_width: number | undefined | null;
  dimensions_height: number | undefined | null;
  mrp: number | undefined | null;
  department_id: number | undefined | null;
  department_code?: string | undefined | null;
  department_name?: string | undefined | null;
  department_group_id?: number | string;
  item_code: string | undefined | null;
  manufacturer_barcode: string | undefined | null;
  client_barcode: string | undefined | null;
  cost_price_required: string | undefined | null;
  sale_price_required: string | undefined | null;
  tax_required: string | undefined | null;
  define_price_required: string | undefined | null;
  mrp_required: string | undefined | null;
  emergency_item: string | undefined | null;
  budget_flag: string | undefined | null;
  forecast_flag: string | undefined | null;
  doctor_appointment_required: "Y" | "N" | undefined | null;
  receipt_without_po: string | undefined | null;
  ap_invoice_without_receipt: string | undefined | null;
  sales_credit: string | undefined | null;
  from_to_datetime_required: string | undefined | null;
  production_item: string | undefined | null;
  online_saleable_item: string | undefined | null;
  h1_drug: string | undefined | null;
  manufacture_date_required: string | undefined | null;
  is_entry_required: string | undefined | null;
  status: boolean | null;
  is_mrp_inclusive_tax: string | undefined | null;
  is_ipd_saleable: string | undefined | null;
  is_opd_saleable: string | undefined | null;
  is_checked: boolean;
  test_category_id?: number;
  price_drive?: string | undefined | null;
  hsn_code?: string;
  doctor_required?: string;
  department_group_code?: string;
  is_Recommended?: boolean;
}
export interface IItemUomList {
  uom_id: number;
  uom_code: string;
  uom_desc: string;
  display_name: string;
  sequence_no: number;
  is_primary: boolean | number;
}

export interface IShipmentItemRef {
  getData: () => Promise<IShipmentItemWithUom>;
  clearData: (isAdditionalClear?: boolean) => void;
  setFocus: () => void;
  closeMultiItemPopup: () => void;
}

export interface IShipmentItemWithUom {
  id?: number;
  item_id?: number;
  doctor_id?: number;
  product_family_id?: number;
  item_name: string;
  item_description: string | undefined | null;
  uom_list?: IItemUomList[];
  uom_conversion_allowed: string | undefined | null;
  item_type: string | undefined | null;
  stockable_item: string | "Y" | "N" | undefined | null;
  saleable_item: string | undefined | null;
  internal_order_item: string | undefined | null;
  consumable_item: string | undefined | null;
  service_item: string | undefined | null;
  drug_item: string | undefined | null;
  bom_item: string | undefined | null;
  catalog_item: string | undefined | null;
  asset_item: string | undefined | null;
  warrantable_item: string | undefined | null;
  maintenance_required: string | undefined | null;
  maintenance_frequency: string | undefined | null;
  lot_control: string | undefined | null;
  serial_number_control: string | undefined | null;
  self_life_control: string | undefined | null;
  maximum_qty_level: number | undefined | null;
  mimimum_qty_level: number | undefined | null;
  critical_qty_level: number | undefined | null;
  reorder_qty_level: number | undefined | null;
  inventory_location_required: string | undefined | null;
  bin_info_required: string | undefined | null;
  ar_taxable_item: string | undefined | null;
  ap_taxable_item: string | undefined | null;
  purchasable_item: string | undefined | null;
  Quotation_required: string | undefined | null;
  quality_control_required: string | undefined | null;
  Individual_qa_required: string | undefined | null;
  inspection_approval_required: string | undefined | null;
  maximum_order_qty: number | undefined | null;
  minimum_order_qty: number | undefined | null;
  receipt_required: string | undefined | null;
  days_early_receipt_allowed: string | undefined | null;
  days_late_receipt_allowed: string | undefined | null;
  receipt_tolerance_plus: string | undefined | null;
  receipt_tolerance_minus: string | undefined | null;
  weight: string | undefined | null;
  height: string | undefined | null;
  volume: string | undefined | null;
  dimensions_length: number | undefined | null;
  dimensions_width: number | undefined | null;
  dimensions_height: number | undefined | null;
  mrp: number | undefined | null;
  department_id: number | undefined | null;
  department_code?: string | undefined | null;
  department_name?: string | undefined | null;
  department_group_id?: number | string;
  item_code: string | undefined | null;
  manufacturer_barcode: string | undefined | null;
  client_barcode: string | undefined | null;
  cost_price_required: string | undefined | null;
  sale_price_required: string | undefined | null;
  tax_required: string | undefined | null;
  define_price_required: string | undefined | null;
  mrp_required: string | undefined | null;
  emergency_item: string | undefined | null;
  budget_flag: string | undefined | null;
  forecast_flag: string | undefined | null;
  doctor_appointment_required: "Y" | "N" | undefined | null;
  receipt_without_po: string | undefined | null;
  ap_invoice_without_receipt: string | undefined | null;
  sales_credit: string | undefined | null;
  from_to_datetime_required: string | undefined | null;
  production_item: string | undefined | null;
  online_saleable_item: string | undefined | null;
  h1_drug: string | undefined | null;
  manufacture_date_required: string | undefined | null;
  is_entry_required: string | undefined | null;
  status: boolean | null;
  is_mrp_inclusive_tax: string | undefined | null;
  is_ipd_saleable: string | undefined | null;
  is_opd_saleable: string | undefined | null;
  is_checked: boolean;
  test_category_id?: number;
  price_drive?: string | undefined | null;
  hsn_code?: string;
  doctor_required?: string;
  department_group_code?: string;
  is_Recommended?: boolean;
}

export interface IShipmentChild {
    child_id: number;
      batch_no: string;
  qty: number;
  cp: number;
  sp:number
  mrp: number;
  disc_per: number;
  tax_per: number;
  total: number;
    exp_date: Date|null 

    mfg_date: Date |null

    free: boolean;
    category_name:string
    item_name:string
    uom2_name:string
  

  
}

export interface IShipmentItem {
   id?: string;
    shipment_item_id: number|string;

    item_id: number;

    item_name: string;
    HSN_code:string;

    department_group_id: number;

    department_id: number;
    department_name:string;

    uom_id: number;
    uom:string;

    batch_no: string;

    cp: number;

    sp: number;

    mrp: number;

    disc_per: number;

    tax_per: number;

    total: number;
     payable_amt:number;

    exp_date: Date | null;

    mfg_date: Date | null;

    free: boolean;

    uom1_qty: number;

    uom2_qty: number;

    fuom1_qty: number;

    fuom2_qty: number;
    cp_total:number;

    child_items: IShipmentChild[];
    tax_amount:number;
    disc_amount:number;

   

}

export interface IShipmentSupplier {
  supplier_name: string;
  supplier_id: number;
  supplier_number: string;
  supplier_location_name: string;
  supplier_location_id: number;
  supplier_type: string;
  add_line1: string;
  add_line2: string;
  city_name: string;
  state_name: string;
  district_name: string;
  zip: string;
  avtar: string;
  org_state_code:string;
  supplier_state_code:string;
  supplier_gstin_code:string;
  org_gstin_code:string;


}

export interface IRegistrationFormTab {
  tab_shipment_bill_details?: IRegistrationFormTabDetails;
  tab_shipment_details?: IRegistrationFormTabDetails;
  tab_shipment_item
?: IRegistrationFormTabDetails;
  
 
}

export type IRegistrationFormTabDetails = {
  columns?: IShipmentColumnDetails;
} & ISegmentTabs;


export interface IShipmentColumnDetails {
  tab_shipment_bill_details: ISegmentColumnValue;
  tab_shipment_details: ISegmentColumnValue;

  txt_receipt_no: ISegmentColumnValue;
  dt_receipt_date: ISegmentColumnValue;
  txt_bill_no: ISegmentColumnValue;
  dt_bill_date: ISegmentColumnValue;

  ddl_status: ISegmentColumnValue;
  ddl_bill_status: ISegmentColumnValue;

  txt_discount: ISegmentColumnValue;
  txt_total_discount: ISegmentColumnValue;
  txt_total_tax: ISegmentColumnValue;
  txt_total_bill: ISegmentColumnValue;
  txt_total_payable: ISegmentColumnValue;

  tab_shipment_item: ISegmentColumnValue;

  ddl_department_group: ISegmentColumnValue;
  ddl_department: ISegmentColumnValue;
  ddl_item_name: ISegmentColumnValue;
  ddl_uom: ISegmentColumnValue;

  txt_uom2: ISegmentColumnValue;
  txt_uom1: ISegmentColumnValue;
  txt_fuom2: ISegmentColumnValue;
  txt_fuom1: ISegmentColumnValue;

  txt_batch_number: ISegmentColumnValue;

  txt_cp: ISegmentColumnValue;
  txt_sp: ISegmentColumnValue;
  txt_mrp: ISegmentColumnValue;
  txt_disc: ISegmentColumnValue;
  txt_tax: ISegmentColumnValue;
  txt_total: ISegmentColumnValue;

  dt_exp_date: ISegmentColumnValue;
  dt_mfg_date: ISegmentColumnValue;

  swt_free: ISegmentColumnValue;
  btn_add: ISegmentColumnValue;

  item_name: ISegmentColumnValue;
  HSN_code: ISegmentColumnValue;
  uom: ISegmentColumnValue;
  department_name: ISegmentColumnValue;
  batch_no: ISegmentColumnValue;

  uom2_qty: ISegmentColumnValue;
  uom1_qty: ISegmentColumnValue;
  fuom2_qty: ISegmentColumnValue;
  fuom1_qty: ISegmentColumnValue;

  cp: ISegmentColumnValue;
  sp: ISegmentColumnValue;
  cp_total: ISegmentColumnValue;

  disc_per: ISegmentColumnValue;
  disc_amount: ISegmentColumnValue;
  tax_amount: ISegmentColumnValue;
  payable_amount: ISegmentColumnValue;

  exp_date: ISegmentColumnValue;
  mfg_date: ISegmentColumnValue;
  mrp: ISegmentColumnValue;
}