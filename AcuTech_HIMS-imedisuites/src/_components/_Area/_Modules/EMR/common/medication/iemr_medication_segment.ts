import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";

export interface IMedicine {
    medicine_id: number;
    item_id: number;
    medicine_type_id: number;
    medicine_name: string;
    medicine_types: string;
    primary_uom_id: number;
    secondary_uom_id: number;
    medicine_type_code?: string;
}


export interface IDrugUnit {
    id?: number;
    value: string;
    code: string;
}

export interface IMedicationList {
    booking_id?: number;
    selectedIndex?: number,
    is_checked?: boolean;
    medicine_template_line_id: number,
    medicine_template_header_id: number,
    patient_medication_id?: number,
    medicine?: IMedicine,
    generic_name?: string;
    row_code?: string,
    row_code_type?: string;
    dose?: {
        dose_code?: string;
        dose_description?: string;
    },
    drug_unit: {
        drug_unit_id?: number;
        drug_unit_description?: string;
    },
    frequency: {
        frequency_code?: string;
        frequency_description?: string;
    },

    routine?: {
        routine_list?: IQuickCode[],
        routine_label?: string,
        routine_values?: string,
    },
    when_to_take?: {
        take_code?: string;
        take_description?: string;
    },
    duration?: {
        duration_value?: string;
        duration_display_name?: string;
        duration_unit_id?: number;
    },
    drug_route?: {
        drug_route_id?: number;
        drug_route_description?: string;
    },
    remarks?: string;
    status: boolean;

    atc_reason?: {
        snomed_code?: string,
        snomed_display_name?: string,
        category?: string,
    },
    atc_method?:IQuickCode | null
}