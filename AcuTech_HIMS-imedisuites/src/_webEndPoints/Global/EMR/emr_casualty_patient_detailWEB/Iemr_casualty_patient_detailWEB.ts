import { Toys } from "@mui/icons-material";

export interface ICasulityTemp {
    casualty_patient_detail_id?: number;
    casual_number?: string;
    dt_casualty_date?: string | null;
    registration_number?: string | null;
    patient_name?: string;
    avtar?: string;
    age?: string;
    gender?: string | null;
    patient_address?: string;
    cell_phone?: string;
    bed_no?: string | null;
    patient_id?: number;
    doctor_name?: string;
    department_name?: string | null;
    bed_number?: string | null;
    occuipied_by?: string | null;
    bed_name?: string | null;
    facility_name?: string | null;
    room_number?: string | null;
    room_name?: string | null;
    room_id?: number | null;
    floor_number?: string | null;
    floor_name?: string | null;
    encounter_id?: number;
    registration_date_with_time?: string;
    admission_date?: string;
    admission_number?: string;
    billing_number?: string;
    in_time?: string;
    customer_code?: string;
    customer_name?: string;
    customer_number?: string;
    patient_encounter_id?: number;
    billing_header_id?: number

}