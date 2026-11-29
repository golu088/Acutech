import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ISegmentTabs } from "./hcs_ot_booking_request_form_section";
import { IRegistrationFormTabDetails as IRegistrationFormTabDetailss } from "../hcs_ot_booking_confirmation_form/Ihcs_ot_booking_confirmation_form";

export interface IOtBookingRequestDetails {

    full_name_salutation: string;
    age: string;
    ot_request_id: number;
    request_number: string;
    bill_category_code: string;
    abha_number: string;
    ssn_number: string;
    admission_number: string;
    salutation_id: number;
    first_name: string;
    middle_name: string;
    last_name: string;
    full_name: string;
    patient_id: number;
    date_of_birth: Date;
    gender_code: string;
    cell_number: string;
    email_id: string;
    address1: string;
    address2: string;
    city: string;
    country_id: number;
    state_id: number;
    state_name: string;
    pin_code: string;
    refer_by_type: string;
    refer_department_id: number;
    refer_doctor_id: number;
    refer_type_code: string;
    refer_name: string;
    refer_location: string;
    booking_date: Date;
    item_id: number;
    requested_by: string;
    requested_relation_id: string;
    relation: string;
    requested_contact_number: string;
    requested_email_id: string;
    past_surgery_description: string;
    allergy_description: string;
    diabetes_description: string;
    covid_description: string;
    notes: string;
    requested_date: string;
    created_by: number;
    creation_date: Date;
    last_updation_date: Date;
    last_updated_by: string;
    inactive_date: string;
    inactive_by: string;
    status: boolean;
    approved_by: string;
    approved_date: string;
    approval_flag: string;
    session_id: string;
    installation_id: number;
    org_id: number;
    location_id: string;
    other_refer_deatils: string;
    booking_time: string;
    doctor_name: string;
    doctor: {
        doctor_id: number;
        full_name?: string;
    };
    procedure_name: {
        item_id?: number;
        item_name?: string;
    };
    avtar: string;
    tentative_hours: number;
    department_name: string;
    cell_phone_type: string;
    district_id: string;
    longitude: string;
    latitude: string;
    procedure_department_id: number;
    performing_method_id: number;
    relative_cell_phone_type: string;
    patient_encounter_id: string;
    billing_header_id: number;
    procedure_name1: string;
    ot_name: string;
    performing_method: string;
    procedure_department_name: string;
    atc_referred_type: {
        referred_by_id: number;
        referred_by_type_id: number;
        referred_by_name: string;
        referred_type: string;
        avtar: string;
        status: string | null;
    }
    swt_hiv_serum:boolean
    ddl_anesthesia:string
    DOC?:any[]
    NUR?:any[]
    ANESTHE?:any[]
    swt_hypertension: boolean,
    swt_viral_markers: boolean,
    txt_viral_markers: string,
    NOTELIST:ChecklistItem[]
    text_consent_given:string
    txt_hypertension_description:string,
    txt_hiv_description:string,

}

interface ChecklistItem {
    text: string;
    completed: boolean;
    checklist_master_id?: number | null;
    ot_use_check_list_id?: number;
    sequence_no?: number;
  }
export interface IRegistrationFormTab {
     tab_ot_req_form_sub_header?: IRegistrationFormTabDetails;
    tba_ot_req_patient_details?: IRegistrationFormTabDetails;
    tba_ot_req_booking_details?: IRegistrationFormTabDetails;
    tab_ot_check_list?: IRegistrationFormTabDetails;

      tba_ot_surgeon?: IRegistrationFormTabDetailss
      tba_anesthesia?: IRegistrationFormTabDetailss
      tba_ot_assistant?: IRegistrationFormTabDetailss
      tab_ot_team?:IRegistrationFormTabDetails;
}
export type IRegistrationFormTabDetails = {
    columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;

export interface IEPrescriptionColumnDetails {


    tab_employee_details: ISegmentColumnValue,
    txt_emp_code: ISegmentColumnValue,
   
}
export interface IDepartment {
    department_code: string;
    department_id: number;
    department_name: string;
}
export interface IQuickCode {
    quick_code_set_id: number;
    quick_code_value_id: number;
    value: string;
    description: string;
    code: string;
}

export interface IStatus {
    id: number;
    value: string;
    valuecolor: string;
    color_name: string | null;
    code: string;
    sequence_number: number;
    numerical_value: number | null;
}
export interface IPatientRequest {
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