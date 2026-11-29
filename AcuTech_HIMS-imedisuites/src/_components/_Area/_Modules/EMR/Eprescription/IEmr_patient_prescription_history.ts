import { IMedicationList } from "../common/medication/iemr_medication_segment";

export interface ILabelList {
    internal_control_id?: string;
    display_name_1?: string;
    sequence_no?:number
  }


  export interface IPrescHistoryList { 
    booking_id?: number;
    prescription_detail_id?: number;
    json_complaint?: IComplaint|string;
    json_diagnosis?: IDiagnosis|string;
    json_investigation_prescribed?: IInvestigationPrescribed|string;
    json_prescription_details?: IPrescriptionDetails|string;
    json_patient_precaution?: IPatientPrecaution|string;
    patient_oral_details?: IOralDetails|string;
    patient_ocular_details?: IOcularDetails|string;
    json_service_prescribed?: IServicePrescribed[] |string;
    json_documents?: IDocumentUpload[] |string;
    json_physical_examination?:string
    json_medication_prescribed?:IMedicationList[]|string;
}

export interface IComplaint {
    patient_complaint_id?: number;
    booking_id?: number | null;
    complaint_date?: string;
    complaint_number?: string | null;
    complaint_detail?: string;
    entry_mode?: string;
    STATUS?: boolean;
}

export interface IDiagnosis {
    patient_diagnosis_id?: number;
    booking_id?: number | null;
    diagnosis_date?: string;
    doctor_note?: string;
    entry_mode?: string;
}

export interface IInvestigationPrescribed {
    patient_investigation_id?: number;
    booking_id?: number;
    investigations?: { item_id: number; item_name: string }[];
    prescribed_date?: string | null;
    entry_mode?: string;
    STATUS?: boolean;
}

export interface IPrescriptionDetails {
    prescription_detail_id?: number;
    prescription_number?: string;
    booking_id?: number;
    Follow_Up_date?: string;
    Follow_Up_value?: number;
    Follow_Up_unit?: string;
    isFinal?: boolean;
    Finalized_by?: number;
    status?: string;
    Additional_info_field1_data?: string | null;
    Additional_info_field1_label?: string;
    Additional_info_field2_data?: string | null;
    Additional_info_field2_label?: string;
    Additional_info_field1_mode?: string;
    Additional_info_field2_mode?: string;
    Additional_info_field3_data?: string | null;
    Additional_info_field3_label?: string;
    Additional_info_field3_mode?: string;
    Additional_info_field4_data?: string | null;
    Additional_info_field4_label?: string;
    Additional_info_field4_mode?: string;
    last_updated_by?: string;
    Additional_info_field5_mode?: string;
    Additional_info_field5_data?: string;
    Additional_info_field6_data?: string | null;
    Additional_info_field6_mode?: string;
    Additional_info_field7_mode?: string;
    Additional_info_field7_data?: string | null;
    last_updated_date?: string;
    prescription_date?: string;
    Additional_info_field8_data?: string | null;
    Additional_info_field8_mode?: string | null;
    prescription_file_name?: string;
    referral_department_id?: number;
    referral_doctor_id?: number | null;
    referral_notes?: string | null;
    referral_department_name?: string;
    referral_doctor_name?: string;
    booking_number?: string;
    history_date?: string;
    referred_by_department_name?: string;
    treatment_by?: string;
}

export interface IPatientPrecaution {
    patient_prescribed_prescaution_id?: number;
    booking_id?: number | null;
    Precaution?: string;
    prescribed_date?: string;
    entry_mode?: string | null;
    STATUS?: boolean;
}


export interface IOralDetails {
    upper_missing_teeths?: IOralEntry | null;
    lower_missing_teeths?: IOralEntry | null;
    upper_caries_teeths?: IOralEntry | null;
    lower_caries_teeths?: IOralEntry | null;
    stain_calculas?: IOralEntry | null;
    mobility?: IOralEntry | null;
    gingival?: IOralEntry | null;
    attrition?: IOralEntry | null;
    upper_attrition_teeths?: IOralEntry | null;
    lower_attrition_teeths?: IOralEntry | null;
    patient_habit?: IOralEntry | null;
}

export interface IOralEntry {
    patient_prescribed_oral_id?: number;
    for?: string;
    oral_examination_date?: string;
    oral_examination?: string;
    entry_mode?: string;
    STATUS?: boolean;
}

export interface IOralHabit{
    patient_habit_history_id?:number,
    habit_name?:string
}

export interface IOcularDetails {
    [key: string]: string | number | IOralHabit[] | null;
}

export interface IServicePrescribed {
    patient_service_prescribed_id?: number;
    ref_id?: string;
    department?: {
        department_id: number;
        department_name: string;
    };
    item?: {
        item_id: number;
        item_name: string;
        department_id: number;
    };
    price_amount?: number;
    remarks?: string;
    selectedIndex?: number;
}

export interface IDocumentUpload {
    upload_document_id?: number;
    ref_id?: string;
    document_type?: {
        document_type_id: number;
        document_type_name: string;
    };
    document_name?: string;
    file_name?: string;
    file_type?: string;
    selectedIndex?: number;
    file_path?: string;
}

export interface IPrescriptionHistory {
    label_list?: ILabelList[];
    history_list?: IPrescHistoryList[];
}


export interface ILabels {
      treatmentLbl: string;
      diagnosisLbl: string;
      followUpLbl: string;
      investigationLbl: string;
      complainLbl: string;
      referralDeptLbl: string;
      referralDoctorLbl: string;
      referralNotesLbl: string;
      procedureServiceLbl: string;
      documentFileLbl: string;
      oralExamLbl: string;
      dentalHistoryLbl: string;
      oralHabitLbl: string;
      missingTeethUpperLbl: string;
      missingTeethLowerLbl: string;
      dentalCariesUpperLbl: string;
      dentalCariesLowerLbl: string;
      stainCalculasLbl: string;
      mobilityLbl: string;
      gingivalLbl: string;
      attritionLbl: string;
      attritionTeethUpperLbl: string;
      attritionTeethLowerLbl: string;
      missingTeethDentalCariesLbl: string;
    }

      
    

  
  