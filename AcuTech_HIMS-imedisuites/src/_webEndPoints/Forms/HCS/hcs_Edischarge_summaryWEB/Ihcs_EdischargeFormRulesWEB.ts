import { IVitalEprescriptionTab } from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";


export interface ISegmentColValue {
  tba_complain?: IEDishchargeTabDetails;
  tba_investigation?: IEDishchargeTabDetails;
  tab_vital?: IVitalEprescriptionTab;
  tba_follow?: IEDishchargeTabDetails;
  tba_advice?: IEDishchargeTabDetails;
  tab_medication?:IHcsMedTabDetails,
  column_form_rule_id?: number | null,
  form_name?: string | null,
  display_name?: string | null,
}


export type IDishchargeColumn = {
  lib_complain: ISegmentColumnValue;
  lib_allergy: ISegmentColumnValue
  lib_previous_surgical_history: ISegmentColumnValue;
  lib_previous_investigation: ISegmentColumnValue;
  lib_past_issues: ISegmentColumnValue;
  lib_patient_condition: ISegmentColumnValue;
  lib_pathology: ISegmentColumnValue;
  lib_radiology: ISegmentColumnValue;
  lib_diagnosis: ISegmentColumnValue;
  lib_doctor_notes: ISegmentColumnValue;
  lib_advice: ISegmentColumnValue;
  lib_discharge_advice: ISegmentColumnValue;
  lib_hospital_course: ISegmentColumnValue;
  tba_follow: ISegmentColumnValue;
  tba_complain: ISegmentColumnValue;
  tba_investigation: ISegmentColumnValue;
  tba_vital: ISegmentColumnValue;
  lib_additional_1: ISegmentColumnValue;
  lib_additional_2: ISegmentColumnValue;
  lib_additional_3: ISegmentColumnValue;
  lib_additional_4: ISegmentColumnValue;
  lib_additional_5: ISegmentColumnValue;
  lib_additional_6: ISegmentColumnValue;
  lib_additional_7: ISegmentColumnValue;
  lib_additional_8: ISegmentColumnValue;
  lib_additional_9: ISegmentColumnValue;
  lib_additional_10: ISegmentColumnValue;
  lib_vital_date: ISegmentColumnValue;
  lib_weight: ISegmentColumnValue;
  lib_height: ISegmentColumnValue;
  lib_temperature: ISegmentColumnValue;
  lib_bp_systolic: ISegmentColumnValue;
  lib_bp_diastolic: ISegmentColumnValue;
  lib_pulse: ISegmentColumnValue;
  lib_respiration: ISegmentColumnValue;
  lib_oxygen_level: ISegmentColumnValue;
  lib_bmi: ISegmentColumnValue;
  lib_height_uom: ISegmentColumnValue;
  lib_temperature_uom: ISegmentColumnValue;
  lib_weight_uom: ISegmentColumnValue;
  lib_follow_notes: ISegmentColumnValue;
  lib_follow_up: IFollowUp;
  lib_disease: ISegmentColumnValue;
  lib_past_medical_history:ISegmentColumnValue
  lib_family_history:ISegmentColumnValue

};

export type IFollowUp = {
  Follow_Up_unit: string,
  Follow_Up_value: string,
  Follow_Up_date: string
} & ISegmentColumnValue

export type IEDishchargeTabDetails = {
  columns?: IDishchargeColumn;
} & ISegmentTabs


export type IHcsMedTabDetails = {
  columns?: IHcsMedColumnDetails;
} & ISegmentTabs;

export interface IHcsMedColumnDetails {
  ddl_medicine_type: ISegmentColumnValue;
  atc_medicine_name: ISegmentColumnValue;
  atc_dose: ISegmentColumnValue;
  ddl_dose_unit: ISegmentColumnValue;
  ddl_frequency: ISegmentColumnValue;
  ddl_routine: ISegmentColumnValue;
  ddl_meal: ISegmentColumnValue;
  ddl_duration_unit: ISegmentColumnValue;
  txt_duration: ISegmentColumnValue;
  ddl_drug_route: ISegmentColumnValue;
  txt_remarks: ISegmentColumnValue;
  btn_add: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
  lbl_template: ISegmentColumnValue;
  atc_template: ISegmentColumnValue;
  menu_template: ISegmentColumnValue;
  chk_btn_auto_fill: ISegmentColumnValue;
  atc_reason: ISegmentColumnValue;
  atc_method: ISegmentColumnValue;

}