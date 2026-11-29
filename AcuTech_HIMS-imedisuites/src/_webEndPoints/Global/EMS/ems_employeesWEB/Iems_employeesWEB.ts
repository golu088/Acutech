
export interface IFeeItem {
    employee_visit_wise_fee_id: number
    visit_type_id: number
    item_id: number
    sequence_number: number
}
export interface IEmployees1 {
    employee_id: number;
    employee_code: string;
    employee_name: string;
    department_code: string;
    department_id: number;
    department_group_id: number;
    department_name: string;
    avtar: string;
    gender: string;
    status: boolean;
    card_number?: string;
    price_drive?: string;
    opd_first_fee?: number;
    opd_emergency_fee?: number;
    doctor_id?: number;
    fee_item_list?: IFeeItem[];
}
