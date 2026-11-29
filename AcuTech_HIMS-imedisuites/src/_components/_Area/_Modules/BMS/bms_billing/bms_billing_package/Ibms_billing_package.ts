import { IGetPackageSubItemsByPackageIdEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";

export interface IPackageEntryRef {
  getData: () => Promise<IGetPackageSubItemsByPackageIdEP | null>;
  loadEditData: (row: IGetPackageSubItemsByPackageIdEP) => void;
  resetEntry: () => void;
  setFocus: () => void;
}

export interface IPackageLineJsonItem {
  parent_ref_id:string;
  billing_head_id: number;
  package_line_number: number;
  billing_date: string;
  item_id: number;
  Item_name: string;
  quantity_uom_id: number;
  quantity: number;
  price_list_id: number;
  unit_price: number;
  line_discount: number;
  line_amount: number;
  total_discount_amount: number;
  total_line_amount: number;
  line_accounted_amount: number;
  service_department_id: number;
  doctor_id: number;
  package_id: number;
  is_package_item: boolean;
  line_number: number;
  reserve_billing_line_id: number;
  original_line_number: number;
  ssn: string;
  patient_encounter_id: number;
  department_id: number;
  doctor_full_fee_flag: string | null;
  appointment_date: string;
  doctor_visit_id: number;
  patient_visit_type: string | number | null;
  batch_number: string;
  additional_info_field28: string;
  system_item_lot_number: string;
  lot_expiration_date: string;
  sgst_amt: number;
  cgst_amt: number;
  igst_amt: number;
  ar_tax_code_id: number | null;
  ar_tax_code_detail_id: number | null;
  integrated_tax: number | null;
  taxable_amount: number | null;
  total_tax_amount: number | null;
  created_session_id: string;
  service_employee_id: number;
  appointment_id: number;
  appointment_visit_type_id: number;
}


export interface IPackageRes {
  dt_service_date_time: Date | null
  data: IGetPackageSubItemsByPackageIdEP[]
}