export interface IRequisitionDataEqipment {
    requisition_header_id?: number;
    requisition_no?: string;
    requisition_date?: string;
    type?: string | null;
    employee_name?: string;
    Employee_code?: string | null;
    patient_id?: number | null;
    requisition_status?: string;
    machine_id?: number;
    machine_name?: string;
    machine_code?: string;
    machine_modal_number?: string;
    billing_header_id?: number;
    reference_source?: string
}