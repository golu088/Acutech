export interface Ipayment {
    payment_id: number,
    payment_number: string,
    payment_type: string,
    payment_date: Date | string | null,
    billing_header_id: number,
    billing_number: string,
    payment_mode_id: number,
    Mode: string,
    instrument_date: Date | string | null,
    instrument_number: number
    payment_amount: number,
    remarks: string,
    transaction_status: boolean,
    patient_name: string,
    request_number: number,
    online_payment_id: number
}