interface IReceipt {
    Mode: string;
    billing_header_id: number;
    billing_number: string | number;
    customer_bank_address: string;
    customer_bank_branch_name: string;
    customer_bank_name: string;
    instrument_date: Date | null;
    instrument_number: string | number;
    online_payment_id: string | number | null;
    patient_name: string;
    receipt_amount: number;
    receipt_date: Date | null;
    receipt_id: number;
    receipt_mode_code: string;
    receipt_mode_id: number;
    receipt_number: string;
    receipt_type: string;
    remarks: string | null;
    request_number: string | null;
    tot_receipt_amount: number;
    transaction_status: string | null;
}