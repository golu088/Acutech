export interface IBedHistory {

    release_reason?: string;
    from_date?: string | null;
    to_date?: string | null;
    bed_name?: string;
    bed_number?: string;
    facility_type?: string;
    room_number?: string;
    room_name?: string;
    bed_id?: number;
    room_id?: number;
    patient_encounter_id?: number;

}

export interface IPatientHistory {
    patient_bed_id?: number;
    assign_reason?: string;
    from_date?: string;
    to_date?: string | null;
    bed_name?: string;
    bed_number?: string;
    facility_type?: string;
    facility_name?: string;
    room_number?: string;
    room_name?: string;
    bed_id?: number;
    room_id?: number;
    patient_encounter_id?: number;
    type?: string;
    release_reason?: string | null;
}
export interface IBedlistTransfer {
    patient_id?: number;
    cell_no?: string;
    full_name?: string;
    avtar?: string;
    gender?: string;
    age?: string;
    reg_no?: string;
    patient_encounter_id?: number;
    type?: string;
    addmission_date?: Date | null;
    addmission_no?: string;
    patient_bed_id?: number;
    bed_id?: number;
    bed_number?: string;
    facility_name?: string;
    bed_name?: string;
    room_number?: string;
    room_name?: string;
    room_id?: number;
    history?: IPatientHistory[];
    Action?: string
    doctor_dept?: string;
    doctor_name?: string;
}

export interface InsertUpdateBedTransfer {

    flag?: string;
    old_patient_bed_id?: number;
    patient_encounter_id?: number;
    patient_admission_date?: Date | string | null;
    new_bed_id?: number;
    validate_user_id?: number | null;
    web_page_url?: string;
    transfer_reason?: string;
    status?: boolean;
    user_id?: number;
    session_id?: string;
    language_id?: number | null;
    location_id?: number;
    installation_id?: number;
    org_id?: number;
    json_filter?: string;

}


export interface IGetAdmissionDetailsAgainstBillDateEP {
  patient_bed_id: number
  facility_id: number
  facility_code: string
  facility_name: string
}



