import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { IEDishchargeAdditionalField } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { IInvestigationResult, IIProcedureServiceRes } from "@acutech_modules/EMR/Eprescription/IEprescription";
import { IMedicine } from "@acutech_modules/EMR/common/medication/iemr_medication_segment";
import { IFinalVitalResult } from "@acutech_modules/EMR/common/vital/IVital";
import { IPatientProps } from "@acutech_modules/HCS/hcs_patient_edischarge_summary/hcs_patient_edischarge_summary_section";

export interface IMedicineRow {
  medicine?: {
    medicine_id?: number;
    item_id?: number;
    medicine_type_id?: number;
    medicine_name?: string;
    medicine_types?: null;
    primary_uom_id?: number;
    secondary_uom_id?: number;
  };
  drug_route_id?: number | string;
  drugRouteLabel?: number | string;
  dose_qty?: number | null;
  dose_qty_unit?: number | null;
  dose_qty_unit_label?: string;
  doseFrequencyLabel?: number | string;
  dose_frequency_code?: number;
  dose_duration?: number;
  dose_duration_unit?: number;
  dose_duration_unit_label?: string;
  doseSummary?: string;
  remarks?: string;
  lastUpdate?: number;
  medicineItemUOMList?: [];
  patient_medication_id?: number;
  isDeleted?: boolean;
}

export interface IDischargeDetail {
  Follow_Up_date?: Date | string;
  Follow_Up_value?: string;
  Follow_Up_unit?: string;
}

export interface IDiseases {
  disease_id?: number;
  disease_name?: string;

}


export interface IDefaultValue {
  additionalFieldList: IEDishchargeAdditionalField[];
  followUpValue?: string;
  ddl_type?: string;
  atc_search_result?: IRegistrationSearchReasult;
}

export interface IVitalRef {
  getData: () => Promise<IFinalVitalResult>;
  clearAll: () => void;
}

export interface IPatientRef {
  getData(): IPatientProps;
  crearAll(data: boolean): boolean;
}


export interface IMedicineData {
  patient_medication_id: number;
  medicine: IMedicine;
  drug_route_id: number;
  dose_qty: string;
  dose_qty_unit: number;
  dose_frequency_code: string;
  dose_duration: string,
  dose_duration_unit: number,
  doseSummary: string | null,
  remarks: string,
  routine_codes: string,
  meal: string;
}

export interface IMedicineRes {
  is_validated?: boolean,
  data?: IMedicineData[] | undefined
}

export interface IMedicineRef {
  HeaderValidationCaller(type: string): [];
  getData: () => Promise<IMedicineRes>;
  reset: () => void;
}


export interface IInvestigationRef {
  getInvestigationData(): IInvestigationResult[];
  clear: () => void;
}



export type IComplaint = {
  complaint_details?: IMetaData[] | null | undefined;
} & IDischargeField;

export type IDisease = {
  disease_details?:
  IDiseases[]
  | IMetaData[]
  | null
  | undefined;
} & IDischargeField;

export type IPreviousSurgicalHistory = {
  previous_surgical_history?: IMetaData[] | null | undefined;
} & IDischargeField;

export type IPreviousInvestigation = {
  previous_investigation?: IMetaData[];
} & IDischargeField;
export type IPatientMedicalHistory = {
  Past_medical_history?: IMetaData[];
} & IDischargeField;

export type IPastIssue = {
  past_issues?: IMetaData[];
} & IDischargeField;
export type IAllergy = {
  allergy?: IMetaData[];
} & IDischargeField;

export type IPatientCondition = {
  patient_condition?: IMetaData[];
} & IDischargeField;

export type IHospitalCourse = {
  hospital_course?: IMetaData[];
} & IDischargeField;

export type IDischargeAdvice = {
  discharge_advice?: IMetaData[];
} & IDischargeField;

export type IPathologyDetails = {
  pathology_details?: IMetaData[];
} & IDischargeField;

export type IRadiologyDetails = {
  radiology_details?: IMetaData[];
} & IDischargeField;

export type IPatientDiagnosis = {
  patient_diagnosis?: IMetaData[];
} & IDischargeField;

export type IDoctorNotes = {
  doctor_notes?: IMetaData[];
} & IDischargeField;

export type IFollowNotes = {
  follow_notes?: IMetaData[];
} & IDischargeField;

export type IAdditional1 = {
  additional_1?: IMetaData[];
} & IDischargeField;

export type IAdditional2 = {
  additional_2?: IMetaData[];
} & IDischargeField;

export type IAdditional3 = {
  additional_3?: IMetaData[];
} & IDischargeField;

export type IAdditional4 = {
  additional_4?: IMetaData[];
} & IDischargeField;

export type IAdditional5 = {
  additional_5?: IMetaData[];
} & IDischargeField;

export type IAdditional6 = {
  additional_6?: IMetaData[];
} & IDischargeField;

export type IAdditional7 = {
  additional_7?: IMetaData[];
} & IDischargeField;

export type IAdditional8 = {
  additional_8?: IMetaData[];
} & IDischargeField;

export type IAdditional9 = {
  additional_9?: IMetaData[];
} & IDischargeField;

export type IAdditional10 = {
  additional_10?: IMetaData[];
} & IDischargeField;

export interface IDischargeField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
  rule_code?: string;
}

export interface IDragSeqProperty {
  json_chief_complaint?: number | null | undefined;
  json_previous_surgical_history?: number | null | undefined;
  json_previous_investigation?: number | null | undefined;
  json_past_issues?: number | null | undefined;
  json_patient_condition?: number | null | undefined;
  json_hospital_course?: number | null | undefined;
  json_discharge_advice?: number | null | undefined;
  json_patient_diagnosis?: number | null | undefined;
  json_doctor_notes?: number | null | undefined;
  json_follow_notes?: number | null | undefined;
  json_pathology_result?: number | null | undefined;
  json_radiology_result?: number | null | undefined;
  json_medication?: number | null | undefined;
  json_additional_1?: number | null | undefined;
  json_additional_2?: number | null | undefined;
  json_additional_3?: number | null | undefined;
  json_additional_4?: number | null | undefined;
  json_additional_5?: number | null | undefined;
  json_additional_6?: number | null | undefined;
  json_additional_7?: number | null | undefined;
  json_additional_8?: number | null | undefined;
  json_additional_9?: number | null | undefined;
  json_additional_10?: number | null | undefined;
  json_follow_up?: number | null | undefined;
  json_patient_disease?: number | null | undefined;
  json_allergy?: number | null | undefined;
  json_patient_medical_history?: number | null | undefined;
  json_family_history?: number | null | undefined;



}

export interface IDragSeqList {
  key?: string | null | undefined;
  sequence: number | null | undefined;
}

export interface IAddState {
  json_additional_1: IAdditional1 | undefined;
  json_additional_2: IAdditional2 | undefined;
  json_additional_3: IAdditional2 | undefined;
  json_additional_4: IAdditional2 | undefined;
  json_additional_5: IAdditional2 | undefined;
  json_additional_6: IAdditional2 | undefined;
  json_additional_7: IAdditional2 | undefined;
  json_additional_8: IAdditional2 | undefined;
  json_additional_9: IAdditional2 | undefined;
  json_additional_10: IAdditional2 | undefined;
}

export interface IEprescriptionMedicine {
  patient_medication_id: number
  booking_id: any
  item_id: number
  medication: string
  dose_qty: number
  dose_qty_unit: number
  drug_route_id: number
  dose_duration: string
  dose_duration_unit: number
  STATUS: boolean
  sos: any
  Medicine_id: number
  Medicine_type_id: number
  primary_uom_id: number
  secondary_uom_id: any
  dose_summary: any
  dose_frequency_code: string
  remarks: string
  routine_codes: string
  meal: string
}

interface IHistoryDetails {
  is_validated: boolean;
  data?: any[];
}
interface IHistoryRef {
  getData(): Promise<IHistoryDetails>;
  reset: () => void;
}
