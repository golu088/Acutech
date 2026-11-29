import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IEprescriptionFormTab {
  tab_vital?: IVitalEprescriptionTab;
  tba_eprescription_complain?: IEEprescriptionTabDetails;
  tba_eprescription_investigation?: IEEprescriptionTabDetails;
  tba_eprescription_follow_up?: IEEprescriptionTabDetails;
  tab_medication?: IMedicationTabColumnDetails;
  tab_unaided_visual_acuity?: IUnaidedTabDetails;
  tab_unaided_old_glass?: IUnaidedTabDetails;
  tab_unaided_with_pin_hole?: IUnaidedTabDetails;
  tab_aided_visual_acuity?: IAidedVisualActivityTabDetails;
  tab_oral_examnation?: IOralExamnationTabDetails;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
  tab_physical_examination?: IPhysicalExaminationTabDetails;
  tab_precautions?: IPrecautionsTabDetails;
  tab_procedure_service?: IEEprescriptionTabDetails;
  tab_document_file?: IEEprescriptionTabDetails;
  tab_visit_history?: IVisitHistory;
  tab_faq?: IFAQTabDetails;
  tab_gyno_history?: IGynoHisTabDetails;
  tab_plan_and_dev?: IPlaneDevHisTabDetails;
  tab_husband_details?: IHusbandDetailsTab;
  tab_sexual_history?: ISexualHistoryTab;
  tab_art_history?: IArtHistoryTab;
  tab_contraceptive_history?: IContraceptiveHistoryTab;
  tab_obstetric_history?: IObstetricHistoryTab;
  tab_menstrual_history?: IMenstrualHistoryTab;
  tab_advice?:IHAdviceTab
  tab_provisional_diagnosis?:IDiagnosisTab
  tab_diagnosis?:IProvisionalDiagnosisTab;
  tab_common?:ICommonTabDetails;
}

export type ICommonTabDetails = {
  columns?: ICommonColumnDetails;
} & ISegmentTabs;

export interface ICommonColumnDetails {
  tab_common: ISegmentColumnValue;
  ddl_advice_by: ISegmentColumnValue;
  dt_prescription_date_time: ISegmentColumnValue;
  ddl_advice_department_id: ISegmentColumnValue;
}

export type IDiagnosisTab = {
  columns?: IDiagnosisColumn;
} & ISegmentTabs;

export interface IDiagnosisColumn {
    //lib_eprescription_nutritional_advice: ISegmentColumnValue;
}

export type IProvisionalDiagnosisTab = {
  columns?: IProvisionalDiagnosisColumn;
} & ISegmentTabs;

export interface IProvisionalDiagnosisColumn {
    //lib_eprescription_nutritional_advice: ISegmentColumnValue;
}


export type IHAdviceTab = {
  columns?: IAdviceColumn;
} & ISegmentTabs;

export interface IAdviceColumn {
    lib_eprescription_nutritional_advice: ISegmentColumnValue;
}

export type IHusbandDetailsTab = {
  columns?: IHusbandDetailsColumn;
} & ISegmentTabs;

export interface IHusbandDetailsColumn {}

export type ISexualHistoryTab = {
  columns?: ISexualHistoryColumn;
} & ISegmentTabs;

export interface ISexualHistoryColumn {}

export type IArtHistoryTab = {
  columns?: IArtHistoryColumn;
} & ISegmentTabs;

export interface IArtHistoryColumn {
  lbl_attempt: ISegmentColumnValue;
  lbl_iui_ivf: ISegmentColumnValue;
  lbl_protocol: ISegmentColumnValue;
  lbl_no_of_oocyte: ISegmentColumnValue;
  lbl_no_of_embryo: ISegmentColumnValue;
  lbl_fresh_fet: ISegmentColumnValue;
  lbl_set_det: ISegmentColumnValue;
  lbl_outcome: ISegmentColumnValue;
}

export type IContraceptiveHistoryTab = {
  columns?: IContraceptiveHistoryColumn;
} & ISegmentTabs;

export interface IContraceptiveHistoryColumn {
  lbl_previous_contraceptive: ISegmentColumnValue;
  lbl_type: ISegmentColumnValue;
  lbl_duration: ISegmentColumnValue;
  lbl_duration_since_stop: ISegmentColumnValue;
  lbl_since_stop_duration_unit: ISegmentColumnValue;
}

export type IObstetricHistoryTab = {
  columns?: IObstetricHistoryColumn;
} & ISegmentTabs;

export interface IObstetricHistoryColumn {
  lbl_mode_of_conception: ISegmentColumnValue;
  lbl_mode_of_termination: ISegmentColumnValue;
  lbl_complication: ISegmentColumnValue;
  lbl_living_child_status: ISegmentColumnValue;
  lbl_year_of_conception: ISegmentColumnValue;
}

export type IMenstrualHistoryTab = {
  columns?: IMenstrualHistoryColumn;
} & ISegmentTabs;

export interface IMenstrualHistoryColumn {}

export type IFAQTabDetails = {
  columns?: IFAQColumnDetails;
} & ISegmentTabs;

export interface IFAQColumnDetails {}

export type IGynoHisTabDetails = {
  columns?: IGynoHisColumnDetails;
} & ISegmentTabs;

export interface IGynoHisColumnDetails {
  // lib_menstrual_history: ISegmentColumnValue;
  // lib_obstetric_history: ISegmentColumnValue;
  // lib_contraceptive_history: ISegmentColumnValue;
  // lib_art_history: ISegmentColumnValue;
  // lib_sexual_history: ISegmentColumnValue;
  // lib_husband_details: ISegmentColumnValue;
}

export type IPlaneDevHisTabDetails = {
  columns?: IPlaneDevColumnDetails;
} & ISegmentTabs;

export interface IPlaneDevColumnDetails {
  treatment_type: ISegmentColumnValue;
  txt_indication: ISegmentColumnValue;
  txt_protocol: ISegmentColumnValue;
  tbl_btn_source_of_oocyte: ISegmentColumnValue;
  tbl_btn_source_of_sperm: ISegmentColumnValue;
  tbl_btn_plan_for_et: ISegmentColumnValue;
  tbl_btn_pgt: ISegmentColumnValue;
}

export type IVisitHistory = {
  columns?: IVisitHistoryColumn;
} & ISegmentTabs;

export type IVisitHistoryColumn = {};

export type IPrecautionsTabDetails = {
  columns?: IPrecautionsColumns;
} & ISegmentTabs;

export type IPrecautionsColumns = {};

export type IPhysicalExaminationTabDetails = {
  columns?: IPhysicalExaminationColumns;
} & ISegmentTabs;

export type IPhysicalExaminationColumns = {
  lib_box_1: ISegmentColumnValue;
  lib_box_2: ISegmentColumnValue;
  lib_box_3: ISegmentColumnValue;
  lib_box_4: ISegmentColumnValue;
  lib_box_5: ISegmentColumnValue;
  lib_box_6: ISegmentColumnValue;
  lib_box_7: ISegmentColumnValue;
};

export type IMedicationTabColumnDetails = {
  columns?: IMedicationColumnDetails;
} & ISegmentTabs;

export interface IMedicationColumnDetails {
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
  atc_reason:ISegmentColumnValue;
  atc_method:ISegmentColumnValue;
}

export type IEEprescriptionTabDetails = {
  columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;

export type IUnaidedTabDetails = {
  columns?: IUnaided;
} & ISegmentTabs;

export type IOralExamnationTabDetails = {
  columns?: IOralExamnation;
} & ISegmentTabs;

export type IVitalEprescriptionTab = {
  columns?: IVitalEprescriptionColunms;
} & ISegmentTabs;

export type IAidedVisualActivityTabDetails = {
  columns?: IAidedVisualActivityColumnDetails;
} & ISegmentTabs;

export interface IVitalEprescriptionColunms {
  dt_vital_date: ISegmentColumnValue;
  txt_vital_weight: ISegmentColumnValue;
  txt_vital_height: ISegmentColumnValue;
  txt_vital_temperature: ISegmentColumnValue;
  txt_vital_bp_systolic: ISegmentColumnValue;
  txt_vital_bp_diastolic: ISegmentColumnValue;
  txt_vital_pulse: ISegmentColumnValue;
  txt_vital_respiratory: ISegmentColumnValue;
  txt_vital_oxygen_level: ISegmentColumnValue;
  txt_vital_bmi: ISegmentColumnValue;
  ddl_vital_height_uom_id: ISegmentColumnValue;
  ddl_vital_weight_uom_id: ISegmentColumnValue;
  ddl_vital_temperature_uom_id: ISegmentColumnValue;
}

interface IEPrescriptionColumnDetails {
  lib_eprescription_co_Morbidities: ISegmentColumnValue;
  lib_gynaecological_history: ISegmentColumnValue;
  lib_eprescription_complain: ISegmentColumnValue;
  lib_eprescription_complain_desc: ISegmentColumnValue;
  lib_eprescription_diagnosis: ISegmentColumnValue;
  lib_eprescription_doctor_notes: ISegmentColumnValue;
  lib_eprescription_drug_history: ISegmentColumnValue;
  lib_eprescription_investigation: ISegmentColumnValue;
  lib_eprescription_investigation_result: ISegmentColumnValue;
  lib_eprescription_management_plan: ISegmentColumnValue;
  lib_eprescription_medication: ISegmentColumnValue;
  lib_eprescription_past_issues: ISegmentColumnValue;
  lib_eprescription_allergy: ISegmentColumnValue;
  lib_eprescription_previous_investigation: ISegmentColumnValue;
  lib_eprescription_previous_surgical_history: ISegmentColumnValue;
  lib_eprescription_follow_up: ISegmentColumnValue;
  atc_follow_up_notes: ISegmentColumnValue;
  lib_fundus_examination: ISegmentColumnValue;
  lib_glass_power: ISegmentColumnValue;
  lib_disease: ISegmentColumnValue;
  txt_referral_notes: ISegmentColumnValue;
  ddl_referral_doctor_id: ISegmentColumnValue;
  ddl_referral_department_id: ISegmentColumnValue;
  lib_eprescription_past_medical_history: ISegmentColumnValue;



}

export interface IUnaided {
  tgl_btn_visual_acutity_right: ISegmentColumnValue;
  tgl_btn_visual_acutity_left: ISegmentColumnValue;
  tgl_btn_pin_hole_right: ISegmentColumnValue;
  tgl_btn_pin_hole_left: ISegmentColumnValue;
  tgl_btn_old_glass_right: ISegmentColumnValue;
  tgl_btn_old_glass_left: ISegmentColumnValue;
}

export interface IOralExamnation {
  lib_dental_history: ISegmentColumnValue;
  atc_oral_habit: ISegmentColumnValue;
  txt_missing_teeth_upper: ISegmentColumnValue;
  txt_missing_teeth_lower: ISegmentColumnValue;
  txt_dental_caries_upper: ISegmentColumnValue;
  txt_dental_caries_lower: ISegmentColumnValue;
  tgl_btn_stain_calculas_code: ISegmentColumnValue;
  tgl_btn_mobility_code: ISegmentColumnValue;
  tgl_btn_gingival_recession_code: ISegmentColumnValue;
  tgl_btn_attrition_code: ISegmentColumnValue;
  txt_attrition_teeth_upper: ISegmentColumnValue;
  txt_attrition_teeth_lower: ISegmentColumnValue;
  txt_missing_teeth_dental_caries: ISegmentColumnValue;
  lib_glass_power: ISegmentColumnValue;
  lib_fundus_examination: ISegmentColumnValue;
}

export interface IAidedVisualActivityColumnDetails {
  lbl_rx: ISegmentColumnValue;
  lbl_spherical_code: ISegmentColumnValue;
  lbl_cylinder_code: ISegmentColumnValue;
  lbl_axis_code: ISegmentColumnValue;
  lbl_vision_acuity: ISegmentColumnValue;
  lbl_near_add_code: ISegmentColumnValue;
  near_vision_code: ISegmentColumnValue;
  lbl_row_0: ISegmentColumnValue;
  lbl_row_1: ISegmentColumnValue;
}
