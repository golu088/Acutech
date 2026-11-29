export interface ICreditDebitDefaultValue {
    txt_bank_name?: string;
    txt_transaction_number?: string;
    txt_card_number?: number | undefined;
    dt_expiry_date?: Date | null;
}

export interface IChequeDefaultValue {
    txt_bank_name?: string;
    txt_branch_name?: string;
    txt_cheque_number?: string;
    dt_cheque_date?: Date | null;
}

export interface IDemandDraftDefaultValue {
    txt_bank_name?: string;
    txt_bank_branch_name?: string;
    txt_demand_draft_number?: string;
    dt_demand_draft_date?: Date | null;
    swt_narration?: boolean
}
export interface IUpiDefaultValue {
    txt_upi_id?: string;
    txt_transaction_number?: string;
}

const defaultValue: ICreditDebitDefaultValue = {
    txt_bank_name: '',
    txt_transaction_number: '',
    txt_card_number: undefined,
    dt_expiry_date: null
};