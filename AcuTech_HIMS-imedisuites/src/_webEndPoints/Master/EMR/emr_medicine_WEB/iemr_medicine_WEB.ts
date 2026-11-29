import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";

export interface IInsertUpdateMedicineTemplate {
    json_template_header: string;
    json_template_line: string;
    status: boolean;
    user_id: number;
    session_id: string | null;
    language_id: number | null;
    location_id: number;
    org_id: number;
    installation_id: number;
    json_filter: string;
}

export interface IGetMedicineTemplateList {
    medicine_template_header_id: number
    medicine_template_name: string
    medicine_template_display_name: string
    medicine_template_code: string
    description: string
}

export interface IMedicineTemplateHeader {
    medicine_template_header_id: number
    medicine_template_name: string
    medicine_template_display_name: string
    medicine_template_code: string
    description: string
    available_for_emp_ids: any
    status: boolean
    medicine_template_lines: IMedicineTemplateLines[]
}

export interface ITemplateMedicine {
    medicine_id: number;
    item_id: number;
    medicine_name: string;
    medicine_type: string;
    medicine_type_id: number;
    primary_uom_id: number;
    secondary_uom_id: number;
    medicine_type_code: string;
}

export interface IMedicineTemplateLines {
    medicine_template_line_id: number;
    medicine_template_header_id: number;
    patient_medication_id: number;
    medicine: ITemplateMedicine,
    sequence_no: number;
    item_id: number;
    dose_qty: number;
    dose_qty_unit: number;
    drug_route_id: number;
    dose_frequency_code: string;
    dose_duration: string;
    dose_duration_unit: number;
    precautions: string | null;
    remarks: string;
    dose_summary: string | null;
    sos: boolean;
    routine_codes: string;
    meal: string;
    status: boolean;
    atc_method: IQuickCode | null
    medicine_type_code: string;
    atc_reason?: {
        snomed_code?: string,
        snomed_display_name?: string,
        category?: string,
    }
}


