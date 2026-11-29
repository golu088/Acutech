export interface IOPDBillingAmtDetails {
  opd_amount?: number;
  consultation_amount?: number;
  pathology_amount?: number;
  radiology_amount?: number;
  other_amount?: number;
}

export interface IDuesData {
  customer_type?: string;
  bill_type?: string;
  dues_amount?: number;
}
export interface ICollectionData {
  receipt_mode: string;
  receipt_type: string;
  billing_category_display_name: string;
  billing_category_code?: string | null; 
  total_receipt_amount: number;
  payment_amount:number
}