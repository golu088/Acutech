export interface InsertUpdatePatientDischarge {
    flag: string,
    billing_header_id: Number | null,
    patient_encounter_id: Number | null,
    admission_number: string,
    release_date: string,
    release_time: string,
    release_reason: string,
    internal_remarks: string,
    remarks: string,
    discharge_approved_by: Number | null,
    web_page_url: string,
    status: boolean,
    user_id: Number | null,
    session_id: string,
    language_id: Number | null,
    location_id: Number | null,
    installation_id: Number | null,
    org_id: Number | null,
    json_filter: string | null
}

export interface IpatientDischargeDetails {
    patient_encounter_id?: number,
    discharge_reason?: string,
    patient_discharge_approved_by?: number | null,
    release_date: string | null,
    out_time: string | null,
    status: string
}

