export interface IDepartment {
    department_id?: number,
    department_name?: string,
    department_code?: string,
    price_drive?: string,
    status?: boolean
}

export interface IDepartmentJsonFilter {
    flag?: string;
    bill_type?: string;
    department_group_code?: string;
    patient_encounter_id?:number;
    patient_id?:number;
}