export interface IAmissionHistory {

    patient_encounter_id?: number;
    patient_id?: number;
    doctor_id?: number | null;
    admission_date: string;
    discharge_date: string | null;
    patient_admission_number?: string;
    discharge_reason?: string | null;
    customer_id?: number;
    customer_name?: string;
    customer_number?: string;
    customer_type?: string;
    billing_customer_location_id?: number;
    doctor_name?: string;
    encounter_type?: string;
    customer_code?: string;
    customer_location_name?: string;
    in_time?: string;
    admisison_type?: string;
    ib_number?: string;
    bed_number?: string;
    room_number?: string;
    facility_name?: string;
    floor_name?: string;

}