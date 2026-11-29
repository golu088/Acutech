export interface IAdmission {

    patient_encounter_id?: number,
    patient_admission_number?: string,
    encounter_date?: Date,
    billing_header_id?: number,
    billing_number?: string,
    patient_full_name?: string,
    bed_number?: string,
    pt_attd_relation?: string,
    pt_attd_name?: string,
    pt_attd_contact_no?: string,
    ssn?: string
    floor_name?: string;
    room_number?: string;
    facility_name?: string;

}

export interface IJsonObjPatient {
    flag: string,
    json_Admission: string,
    json_EmployeeList: string,
    patient_encounter_id: number,
    patient_id: number,
    web_page_url: string,
    validate_user_id: number,
    status: boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string
}