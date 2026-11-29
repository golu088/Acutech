export interface IJsonObjWellness {
    json_physical_activity: string | null;
    json_general_assessment: string | null;
    json_patient_lifestyle: string | null;
    json_patient_women_health: string | null;
    bill_type: string | null;
    admission_number: string | null;
    booking_number: string | null;
    token_number: string | null;
    web_page_url: string | null;
    validate_user_id: number;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    installation_id: number;
    org_id: number;
    json_filter: string | null;
}