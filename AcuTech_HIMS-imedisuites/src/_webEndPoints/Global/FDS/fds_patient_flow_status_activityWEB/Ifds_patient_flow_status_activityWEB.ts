export interface IGetOPDConsultPatientStatusActivityEP {
    uhid_No: string;
    patient_name: string;
    registration_date: string;
    opd_bill_no: string;
    opd_bill_date_w_user: string;
    booking_date_user: string;
    appointment_date: string;
    checkIn_date_w_user: string;
    vital_date_w_User: string;
    history_date_w_user: string;
    consultation_date_w_ser: string;
    first_print_date_w_user: string;
    bill_status: string;
    item_name: string;
    booking_number: string;
    item_id: number;
    advice_number: string;
    advice_by_date_w_advice_by: string;
}

export interface IGetPatientItemListEP {
    item_id: number;
    item_name: string;
}

export interface IGetOPDOtherPatientStatusActivityEP {
    uhid_no?: string;
    patient_name?: string;
    registration_dt?: string;
    advice_number?: string | null;
    advice_dt_w_user?: string | null;
    opd_bill_no?: string;
    opd_bill_dt_w_user?: string | null;
    billing_item_detail?: string;
    collection_ack_dt_w_user?: string | null;
    lab_receiving_dt_w_user?: string | null;
    report_generate_dt_w_user?: string | null;
    report_approve_dt_w_user?: string | null;
    current_status?: string;
    first_print_date_w_user?: string;
    bill_status?: string;
    Billing_date?: string;
    billing_line_id: number;
    item_id: number;
}

export interface IGetAdmissionNoListByPatientidEP {
    patient_encounter_id: number;
    patient_admission_number: string;
}


export interface IGetAdmissionStatusActivityEP {
    patient_encounter_id: number;
    registration_no: string;
    patient_name: string;
    registration_dt: string;

    patient_admission_number: string;
    admission_dt_w_user: string | null;

    advice_number: string;
    advice_dt_w_user: string;

    sponsor: string;
    main_consultant: string;

    room_admn_transfer_dt_user: string | null;
    visiting_consultant_department: string | null;

    no_of_stay: string;

    bill_finalise_dt_user: string | null;
    bed_release_dt_user: string | null;

    patient_condition_at_discharge: string | null;
}

export interface IGetIPDItemActivityEP {
    uhid_no: string;
    patient_name: string;
    registration_dt: string;
    patient_admission_number: string;
    admission_dt_w_user: string;

    advice_number: string;
    advice_dt_w_user: string;

    requisition_number: string | null;
    requisition_dt_user: string | null;
    requisition_item_detail: string | null;

    billing_item_detail: string;

    bill_dt_w_user: string;

    collection_ack_dt_w_user: string | null;
    lab_receiving_dt_w_user: string | null;
    report_generate_dt_w_user: string | null;
    report_approve_dt_w_user: string | null;

    current_status: string;
    first_print_date_w_user: string;

    bill_status: string;

    Billing_date: string;

    billing_line_id: number;
    item_id: number;
}

export interface IGetIPDPatientBillNumberEP {
    temp_bill_no: string;
    temp_bill_no_w_date: string;
}

export interface IGetOPDPatientBillNumberEP {
    billing_header_id: number;
    billing_number: string;
    bill_number_w_date: string;
    billing_date: string;
}