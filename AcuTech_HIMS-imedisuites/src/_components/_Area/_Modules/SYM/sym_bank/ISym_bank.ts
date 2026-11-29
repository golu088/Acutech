export interface IAccountList {
  "bank_account_id": number|null,
  "reference_id"?:string,
  "txt_branch_name": string,
  "txt_account_number": string,
  "ddl_account_type": string,
  "txt_account_holder": string
}
export interface IBankList {
  bank_id: number,
  bank_name: string,
  bank_type: string,
  status_new: true
}
export interface IBankDetails {
  "bank_id": number,
  "txt_bank_name": string,
  "txt_bank_code": string,
  "txt_bank_display_name": string,
  "txt_bank_print_name": string,
  "ddl_bank_type": string,
  "swt_status": boolean
}
export type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
export interface IQuickCode {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
  code: string;
}

export interface IUserFor {
    quick_code_set_id: number,
  quick_code_value_id: number,
  value: string,
  description: string,
  code: string,}