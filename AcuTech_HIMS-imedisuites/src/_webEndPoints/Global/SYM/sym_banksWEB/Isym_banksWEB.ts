export interface Icity {
    bank_id: number
    bank_name: string
    status_new: null
}


export interface IBankAccount {
  bank_account_id: number | null;
  account_number: string | number;
  branch_name: string;
}

export interface IBank {
  bank_name: string;
  account_lists: IBankAccount[];
}
