import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ISegmentTabs } from "./hcs_ot_booking_request_list_section";

export interface IRegistrationFormTab {
     tab_ot_req_form_sub_header?: IRegistrationFormTabDetails;
     tba_ot_request_list?: IRegistrationFormTabDetails;
 
}
export type IRegistrationFormTabDetails = {
    columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;
export interface IEPrescriptionColumnDetails {


    tab_employee_details: ISegmentColumnValue,
    txt_emp_code: ISegmentColumnValue,
   
}
export interface IPatientRequestList {
    full_name_salutation: string;
    age: string;
    ot_request_id: number;
    request_number: string;
    bill_category_code: string;
    abha_number: string | null;
    ssn_number: string;
    admission_number: string;
    salutation_id: number;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    full_name: string;
    date_of_birth: string | null;
    gender_code: string;
    cell_number: string | null;
    email_id: string | null;
    address1: string;
    address2: string | null;
    city: string | null;
    country_id: number | null;
    state_id: number | null;
    pin_code: string | null;
    refer_by_type: string;
    refer_department_id: number | null;
    refer_doctor_id: number;
    refer_type_code: string | null;
    refer_name: string | null;
    refer_location: string | null;
    booking_date: string;
    item_id: number;
    requested_by: string;
    requested_relation_id: number;
    requested_contact_number: string;
    requested_email_id: string;
    past_surgery_description: string;
    allergy_description: string;
    diabetes_description: string;
    covid_description: string;
    notes: string | null;
    requested_date: string;
    created_by: number;
    creation_date: string;
    last_updation_date: string;
    last_updated_by: number | null;
    inactive_date: string | null;
    inactive_by: string | null;
    status: boolean;
    approved_by: string | null;
    approved_date: string | null;
    approval_flag: string;
    session_id: string;
    installation_id: number;
    org_id: number;
    location_id: number | null;
    other_refer_details: string | null;
    booking_time: string;
    patient_id: number;
    doctor: string;
    procedure_name: string;
    avtar: string;
    tentative_hours: number;
    label_color: string;
    refer_details: string | null;
    refernceNumber: string;
    cell_phone_type: string | null;
    district_id: number | null;
    longitude: number | null;
    latitude: number | null;
    procedure_department_id: number;
    performing_method_id: number;
    relative_cell_phone_type: string;
}