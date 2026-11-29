import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";

export interface IMrdMedication {
    label: string
    code: string
    display_mode: string
    results: IMedicationResults[]
}

export interface IMedicationResults {
    id: number;
    discharge_header_id: number;
    prescription_detail_id: number;
    booking_id: number;
    reference_number: string;
    reference_type: string
    employee_name: string;
    employee_code: string;
    employee_id: number;
    employee_avtar: string;
    created_by_name: string;
    updated_by_name: string;
    item_id: number;
    medication: string;
    dose_qty?: string;
    dose_qty_unit?: number;
    Drug_route_code?: string;
    dose_duration?: string;
    frequency?: string;
    dose_duration_unit?: number;
    dose_summary: string;
    remarks: string;
    Creation_date: string;
}


export interface IMrdDynamicField {
    label: string;
    code: string;
    display_mode: string;
    results: IMrdDynamicFieldResult[];
}

export interface IMrdDynamicFieldResult {
    id: number
    discharge_header_id: number | null;
    prescription_detail_id: number | null;
    booking_id: number | null;
    reference_number: string;
    reference_type: string;
    employee_name: string;
    employee_code: string | null;
    employee_id: number;
    employee_avtar: string | null;
    created_by_name: string;
    updated_by_name: string | null;
    entry_date: string | null;
    entry_mode: string;
    values: string;
    doctor_name: string;
}

export interface IMrdInvestigation {
    label: string
    code: string
    display_mode: string
    results?: IMrdResult[] | undefined | null
}

export interface IMrdResult {
    reference_number: string
    id: number
    discharge_header_id: any
    prescription_detail_id: any
    booking_id: any
    reference_type: string
    employee_name: string
    employee_code: any
    employee_id: number
    employee_avtar: any
    created_by_name: string
    updated_by_name: string
    entry_date: string;
    billing_header_id: number;
    component_names: IMrdComponentName[]
    results: IMrdTestResult[] | undefined | null
}

export interface IMrdComponentName {
    billing_line_id: number
    item_name: string
}

export interface IMrdTestResult {
    result: string
    uom_code: string
    comm_itm_id: number
}

export interface IMrdFilterDefaultValue {
    uid?: string;
    tgl_btn_bill_type?: string;
    atc_search_result?: IRegistrationSearchReasult;
    dt_from_date?: string | Date | undefined | null;
    dt_to_date?: string | Date | undefined | null;
}
export interface IMrdOnSearch {
    uid?: string;
    tgl_btn_bill_type?: string;
    txt_admission_number?: string;
    txt_registration_number?: string;
    dt_from_date?: string | Date | undefined | null;
    dt_to_date?: string | Date | undefined | null;
    txt_booking_number?: string;
}

export interface IInvestigationParam {
    billingHeaderId: string;
    billingLineId: string;
    tempBillNumber: string;
    org_id: number;
    installation_id: number;
}

export interface IGraphProps {
    column_type: string;
    vital_field_setup_id: number;


}

