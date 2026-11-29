import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import { IHabitDetails, IHabitResult } from "./emr_epresc_habit_segment";
import { IDefaultUnaidedVaValue } from "./emr_epresc_unaided_visual_acuity_segment";
import { IDefaultValuePinWithHole } from "./emr_epresc_unaided_pin_hole_segment";
import { IDefaultValueOldGlass } from "./emr_epresc_unaided_old_glass_segment";
import { IFinalVitalResult, IVitalResult } from "../common/vital/IVital";
import { IObstetricHistoryRes, ObstetricHistoryRow } from "./gyno_history/emr_presc_obstetric_history";
import { IARTHistoryRow } from "./gyno_history/Emr_presc_art_history";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IButtonContainerActionMode } from "@acutech_CONTAINTER/ButtonContainer";

export interface IEprescriptionInputData {
  mode: string;
  value?: IMetaData[] | null | undefined;
  For?: string;
  label?: string;
}


export type IGynoHistoryDetails = IGynoHisItem  & ISexualHis & IHusBandItem;

export interface IGynoRes{
      json_gynecologist_history:IGynoHistoryDetails,
      json_obstetric_history:IObstetricHistoryRes,
      json_art_history:IARTHistoryRow
    }


export interface IPrintSplitButton {
  bookingId: number;
  patient_encounter_id: number;
  prescription_detail_id: number;
  report_code?: string;
  prescription_code?: string;
  flag: string;
  fileName?: string;
  isFinal?:boolean;
  isFinalize?:boolean;
  permission?:IEPrescriptionPermission;
  refType?:IPramaRef;
  isShowAbhaLinkButon?: boolean;
  action:IButtonContainerActionMode
}

export interface IEprescriptionComplaint {
  mode?: string | IUserInputMethod;
  complaint_details?: IMetaData[] | null | undefined;
  patient_complaint_id?: number;
  complaint_date?: Date;
  status?: number | string;
}
export interface IdiseasepRes {
  is_validated?: boolean;
  data?: any[] | undefined;
}
export interface IdiseasepRef {
  HeaderValidationCaller(type: string): [];
  getData: () => Promise<IprecautionRes>;
  reset: () => void;
}

interface SelectedPrecaution {
  patient_health_measure_id: number;
  health_measure_id: number;
  measure_description: string;
  measure_type: string;
  status: boolean;
  disease_id: number;
}

export interface IDiseasePra {
  ddl_diseases_id: number;
  disease_name: string;
  disease_code: string;
  selected_precautions: SelectedPrecaution[];
}
export interface IprecautionRes {
  medicine_precaution?: IdiseasepRes;
  diseases_precaution?: IdiseasepRes;
}

export interface IEprescriptionComplaintDescription {
  mode?: string | IUserInputMethod;
  complaint_details?: IMetaData[] | null | undefined;
  patient_complaint_id?: number;
  complaint_date?: Date;
  status?: number | string;
}

export interface IEprescriptionPatientDiagnosis {
  mode?: string | IUserInputMethod;
  doctor_notes?: IMetaData[] | null | undefined;
  patient_diagnosis_id?: number;
  diagnosis_date?: Date;
  status?: number | string;
}

export interface IEprescriptionPatientMedicalHistory {
  mode?: string | IUserInputMethod;
  Past_medical_history?: IMetaData[] | null | undefined;
  patient_history_id?: number;
  history_as_on?: Date;
  status?: number | string;
}
export interface IEprescriptionPatientsurgicallHistory {
  mode?: string | IUserInputMethod;
  Past_surgical_history?: IMetaData[] | null | undefined;
  patient_history_id?: number;
  history_as_on?: Date;
  status?: number | string;
}


export interface IEprescriptionPatientInvestigation {
  mode?: string | IUserInputMethod;
  prescribed_date?: Date;
  status?: number | string;
  patient_investigation_id?: number;
  investigations?: IMetaData[] | null | undefined;
}

export interface IEprescriptionPatientAllergy {
  mode?: string | IUserInputMethod;
  prescribed_date?: Date;
  status?: number | string;
  patient_allergy_id?: number;
  allergy_as_on?: Date;
  Allergies?: IMetaData[] | null | undefined;
}

export type IPramaRef = "PRS";

export interface IEprescriptionPatientPrecaution {
  mode?: string | IUserInputMethod;
  prescribed_date?: Date;
  status?: number | string;
  patient_prescribed_prescaution_id?: number;
  Precaution?: IMetaData[] | null | undefined;
}

export interface IEprescriptionPatientExercise {
  mode?: string | IUserInputMethod;
  prescribed_date?: Date;
  status?: number | string;
  patient_prescribed_exercise_id?: number;
  prescribed_exercises?: IMetaData[] | null | undefined;
}

export interface IEprescriptionPatientDiet {
  mode?: string | IUserInputMethod;
  prescribed_date?: Date;
  status?: number | string;
  patient_prescribed_diet_id?: number;
  prescribed_diet?: IMetaData[] | null | undefined;
}

export interface IEprescriptionSaveUpdate {
  user_id?: number;
  booking_id?: number;
  json_vital?: JSON;
  json_chief_complaint?: JSON;
  json_patient_diagnosis?: JSON;
  json_patient_medical_history?: JSON;
  json_patient_allergy?: JSON;
  json_patient_investigation?: JSON;
  json_disease_health_measures?: JSON;
  json_patient_medication_adverse_effects?: JSON;
  json_medication?: JSON;
  json_prescription_detail?: JSON;
  json_patient_precaution?: JSON;
  json_patient_exercise?: JSON;
  json_patient_diet?: JSON;
  json_patient_investigation_result?: JSON;
  json_patient_physical_examination?: JSON;
  json_patient_disease?: JSON;
  installation_id?: number;
  action?: string;
  error?: string;
  title?: string;
  v_prescription_detail_id: number;
}

export interface IUnaidedFnlData {
  isValid: boolean;
  data?: IUnaidedFieldData[];
}

export interface IUnaidedFieldData {
  patient_prescribed_ocular_id: number;
  for: string;
  ocular_examination_date: Date;
  ocular_examination: string;
  entry_mode: string;
  status: number;
}

export interface IOralExamnationDetails {
  isValid: boolean;
  data?: IOralExamnationField[];
  oral_habit?: IHabitResult[];
  dental_history?: string;
}

export interface IOralExamnationField {
  patient_prescribed_oral_id: number | undefined;
  for: string;
  oral_examination_date: Date;
  oral_examination: string | undefined | null;
  entry_mode: string;
  status: number;
}

export interface IOcluarKey {
  right_unaided_visual_acuity: IOcularKeyDetails;
  left_unaided_visual_acuity: IOcularKeyDetails;
  right_unaided_old_glass: IOcularKeyDetails;
  left_unaided_old_glass: IOcularKeyDetails;
  right_unaided_pin_hole: IOcularKeyDetails;
  left_unaided_pin_hole: IOcularKeyDetails;
  right_sph: IOcularKeyDetails;
  right_cylinder: IOcularKeyDetails;
  right_axis: IOcularKeyDetails;
  right_va: IOcularKeyDetails;
  right_near_add: IOcularKeyDetails;
  right_near_vision: IOcularKeyDetails;
  left_sph: IOcularKeyDetails;
  left_cylinder: IOcularKeyDetails;
  left_axis: IOcularKeyDetails;
  left_added_va: IOcularKeyDetails;
  left_near_add: IOcularKeyDetails;
  left_near_vison: IOcularKeyDetails;
}

type entryMode = "TRIBUTE" | "AUTOCOMPLETE";

export interface IOcularKeyDetails {
  patient_prescribed_ocular_id: number;
  for: string;
  ocular_examination_date: Date;
  ocular_examination: string | null;
  entry_mode: entryMode;
  status: boolean;
  quick_code_value_id: number;
  description: string;
}

interface IAidedVisualAcuty {
  prescribed_ocular_id: number;
  value: string | null;
  quick_code_value_id: number;
  description: string;
}

export interface IAidedVisualAcuity {
  right_sph: IAidedVisualAcuty;
  left_sph: IAidedVisualAcuty;

  right_cyl: IAidedVisualAcuty;
  left_cyl: IAidedVisualAcuty;

  right_axis: IAidedVisualAcuty;
  left_axis: IAidedVisualAcuty;

  right_va: IAidedVisualAcuty;
  left_va: IAidedVisualAcuty;

  right_add: IAidedVisualAcuty;
  left_add: IAidedVisualAcuty;

  right_nv: IAidedVisualAcuty;
  left_nv: IAidedVisualAcuty;
}

export interface IDefaultOralExamnation {
  tgl_btn_stain_calculas_code: string;
  tgl_btn_mobility_code: string;
  tgl_btn_gingival_code: string;
  tgl_btn_attrition_code: string;
  txt_attrition_teeth_upper: string;
  txt_missing_teeth_upper: string;
  txt_missing_teeth_lower: string;
  txt_dental_caries_upper: string;
  txt_dental_caries_lower: string;
  txt_attrition_teeth_lower: string;
}

export interface IOralKey {
  attrition: IOralKeyDetails;
  gingival: IOralKeyDetails;
  lower_attrition_teeths: IOralKeyDetails;
  lower_caries_teeths: IOralKeyDetails;
  lower_missing_teeths: IOralKeyDetails;
  mobility: IOralKeyDetails;
  upper_missing_teeths: IOralKeyDetails;
  stain_calculas: IOralKeyDetails;
  upper_attrition_teeths: IOralKeyDetails;
  upper_caries_teeths: IOralKeyDetails;
  patient_habit: IHabitDetails[] | undefined;
}

export interface IOcularDeatils {
  unaided_visual_acuity?: IDefaultUnaidedVaValue;
  unaided_pin_with_hole?: IDefaultValuePinWithHole;
  unaided_old_glass?: IDefaultValueOldGlass;
  adied_visual_acuity?: IAidedVisualAcuity;
}

export interface IOralKeyDetails {
  patient_prescribed_oral_id: number;
  for: string;
  oral_examination_date: string;
  oral_examination: string;
  entry_mode: string;
  status: boolean;
}

export interface IOralSelectedValue {
  upper_missing_teeth: IOralSelectedDetails;
  lower_missing_teeth: IOralSelectedDetails;

  upper_dental_caries: IOralSelectedDetails;
  lower_dental_caries: IOralSelectedDetails;

  stain_calculas: IOralSelectedDetails;
  mobility: IOralSelectedDetails;
  gingival: IOralSelectedDetails;
  attrition: IOralSelectedDetails;

  upper_attrition_teeth_no: IOralSelectedDetails;
  lower_attrition_teeth_no: IOralSelectedDetails;
}

export interface IOralSelectedDetails {
  patient_prescribed_oral_id: number;
  oral_examination: string | null;
}

export interface IPrescriptionSetup {
  prescription_id: number;
  prescription_code: string;
  prescription_content: string;
  template_type: string;
  is_doctor_signature_1: boolean;
  doctor_signature_1: string;
  is_doctor_signature_2: boolean;
  doctor_signature_2: string;
  is_doctor_signature_3: boolean;
  doctor_signature_3: string;
  footer_content: string;
  header_content: string;
  is_print_with_heading: boolean;
  department_id: number;
  doctor_id: number;
  details: IPrescriptionSetupDetails[];
}

export interface IPrescriptionSetupDetails {
  prescription_detail_id: number;
  segment_column_rule_id: number;
  segment_name: string;
  segment_code: string;
}

export interface IFundusExamination {
  fundus_examination?: IMetaData[] | null | undefined;
  mode?: string | IUserInputMethod;
}

export interface IGlassPower {
  glass_power?: IMetaData[] | null | undefined;
  mode?: string | IUserInputMethod;
}

export interface IBookingStatus {
  action?: string;
  error?: string;
  isFinal?: boolean;
  isLoading?: boolean;
  patient_id?: number;
  isEdit?: boolean;
}
export interface TROOT {
  item_name?: string;
  item_id?: number;
  patient_investigation_id?: number;
  booking_id?: number;
  item_ids?: string;
  result_date_1?: string;
  result_date?: Date;
  result_value?: string;
  patient_investigation_result_id?: number;
  prescribed_date?: Date;
  Istatus?: boolean;
  Last_updated_by?: number;
  Last_update_date?: string;
}

export interface IInvestigationResult {
  item_name: string;
  item_id: number;
  patient_investigation_id: number;
  booking_id: number;
  item_ids: string;
  result_date_1: string;
  result_date: string;
  result_value: string;
  patient_investigation_result_id: number;
  prescribed_date: any;
  Istatus: boolean;
  Last_updated_by: number;
  Last_update_date: string;
}

export interface IPhyRef {
  HeaderValidationCaller(type: string): any;
}

export interface IUnaddedRef {
  getData: () => Promise<IUnaidedFnlData>;
  clearAll: () => void;
}
export interface IServicePrescriRef {
  getData: () => Promise<IIProcedureServiceRes>;
  reset: () => void;
}

export interface IDocumentRef {
  getData: () => Promise<string>;
  reset: () => void;
}

export interface IAddedVisualAcuityRef {
  getData: () => Promise<IUnaidedFieldData>;
  clearAll: () => void;
}

export interface IOralExamnationRef {
  getData: () => Promise<IOralExamnationDetails>;
  clearAll: () => void;
}

export interface IVitalRef {
  getData: () => Promise<IFinalVitalResult>;
  clearAll: () => void;
}
// interface IVitalPopupRef {
//   submitData(): Promise<IFinalVitalResult>;
//   reset: () => void;
//   getData: () => Promise<IFinalVitalResult>;
//   clearAll: () => void;
// }
export interface INavigatorRef {
  refreshList: () => void;
  clearAll: () => void;
}

//added by vishal
export interface IEprescriptionPatientDisease {
  mode?: string | IUserInputMethod;
  status?: number | string;
  disease_id?: number;
  disease?: IPatientDisease[] | null | undefined;
}

export interface IPatientDisease {
  patient_disease_id: number;
  booking_id: number;
  prescription_detail_id: number;
  disease_id: number;
  disease_name: string;
  disease_entry_date: string;
  entry_mode: string;
  STATUS: true;
}

export interface IEprescriptionParam {
  booking_id: number;
  doctor_id: number;
  patient_encounter_id: number;
  prescription_detail_id?: number;
  department_id?: number;
  flag?: string;
  is_final_global?: boolean;
  gFlag?: "HISTORY_ALL" | "NONE";
  ref?:IPramaRef;
  userPermission: IPermissionData | undefined
}

export interface IProcedureServiceData {
  patient_service_prescribed_id: number;
  department_id: number;
  item_id: number;
  remarks: string;
  price_amount: number;
}

export interface IIProcedureServiceRes {
  is_validated: boolean;
  data?: IProcedureServiceData[];
}

export interface IDoctor {
  department_name: string;
  department_id: number;
  full_name: string;
  department_code: string;
  doctor_id: number;
  employee_id?: number;
}

export interface IFAQItem {
  key: string;
  label: string;
  type: "NUMERIC" | "CHECKBOX" | "TEXT" ;
  startdecorator: string;
  enddecorator: string;
  id?:string;
  result:string|number|boolean
}


export interface IGynoHisItem {
  key: string;
  label: string;
  type: "NUMERIC" | "CHECKBOX" | "TEXT" | "LABEL" |"TOGGLE";
  startdecorator: string;
  enddecorator: string;
  id?:string;
  options?:string[]
  result:string|number|boolean
}


export interface ISexualHis {
  key: string;
  label: string;
  type: "NUMERIC_SELECT" | "CHECKBOX" | "TEXT";
  startdecorator: string;
  enddecorator: string;
  options: string[];
  placeholder:string
  result:string|number|boolean|{
    value?: number;
    unit?: string;
  }
}

export interface IHusBandItem {
  key: string;
  label: string;
  type: "NUMERIC" | "CHECKBOX" | "TEXT" | "LABEL" |"TOGGLE";
  startdecorator: string;
  enddecorator: string;
  id?:string;
  options?:string[],
  placeholder:string
  result:string|number|boolean
}

export interface IGynoHisRes {
  patient_gynae_examination_id: number;
  duration_of_marriage: number;
  duration_of_infertility: number;
  any_previous_pregnancies: boolean;
  any_miscarriages_abortions: boolean;
  miscarriages_abortions_description: string;
  treatment_type: string;
  indication: string;
  protocol: string;
  source_of_oocyte: string;
  source_of_sperm: string;
  plan_for_et: string;
  pgt: string;
  age_at_menarche: number;
  lmp: string;
  cycle_regularity: string;
  cycle_length: string;
  interval: string;
  duration_of_flow: string;
  menstrual_pain: string;
  passage_of_clot: boolean;
  previous_contraceptive: boolean;
  type: string;
  duration: string;
  duration_since_stop: string;
  since_stop_duration_unit: string;
  frequency_of_intercourse: string;
  sexual_difficulties: string;
  bleeding_during_intercourse: boolean;
  occupation: string;
  known_medical_conditions: string;
  history_of_smoking_use: boolean;
  history_of_alcohal_use: boolean;
  history_of_drug_use: boolean;
  spouse_patient_id: string;
  booking_id: number;
  prescription_detail_id: number;
  status: boolean;
  uhid_no:string;
}
export interface IRawPrescriptionPayload {
  json_vital: null | string;
  json_complaint:  string;
  json_diagnosis: string;
  json_patient_history:  string;
  json_patient_allergy:  string;
  json_investigation_prescribed: string;
  json_medication_prescribed: string;
  json_prescription_details:  string;
  json_patient_precaution:  string;
  json_physical_examination:  string;
  json_patient_exercise: string;
  json_patient_diet: string;
  json_patient_investigation_result:  string;
  patient_ocular_details: null | string;
  patient_oral_details: null | string;
  json_patient_disease: null | string;
  json_disease_health_measures: null | string;
  json_patient_medication_adverse_effects: null | string;
  json_service_prescribed: null | string;
  json_documents: null | string;
  json_gynecologist_history: null | string;
  json_obstetric_history: null | string;
  json_art_history: null | string;
  json_patient_surgical_history: string;

}


export interface IEPrescriptionPermission {
  add_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed_allowed: boolean;
}