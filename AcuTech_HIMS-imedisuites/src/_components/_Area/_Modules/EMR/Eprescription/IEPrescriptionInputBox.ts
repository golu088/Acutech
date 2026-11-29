export enum IUserInputMethod {
  "AUTOCOMPLETE",
  "TRIBUTE",
}
export interface IInputLayout {
  label?: string;
  isEditableLabel?: boolean;
  For: string;
  Body?: string;
  list: [];
  selectedValue?: [] | string;
  keyValue?: {
    key: string;
    value: string;
  };
  onBlur?: (arg0: JSON) => void;
  selectedMode?: IUserInputMethod;
  toggleDisabled?: boolean;
  toggleHide?: boolean;
  onLabelChange?: (arg0: JSON) => void;
  toolbarHide?: boolean;
}
export interface IKeyValuePair {
  key: string | number;
  value: string;
}
export interface IEPrescriptionInputBoxButtonsrops {
  listening: boolean;
  handleToggle: (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
  eleAutoCompleteRef: React.MutableRefObject<any>;
  handleChangeMode: (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    value: any
  ) => void;
  mode: IUserInputMethod;
  toggleDisabled?: boolean;
  toggleHide?: boolean;
  resetTranscript: () => void;
  eleRef?: React.MutableRefObject<any>;
}

export interface IPhysicalExamination {
  patient_physical_examination?: IPhysicalExaminationField;
}

export interface IPhysicalExaminationField {
  patient_physical_examination_id?: number;
  booking_id?: number;
  examination_date?: string;
  pulse?: string;
  impression?: string;
  lymph_node?: string;
  cyan?: string;
  oed?: string;
  thyroid?: string;
  clubbing?: string;
  pulse_rate?: number;
  bp_systolic?: number;
  bp_diastolic?: number;
  bp?: string;
  cvs?: object;
  cvs_s1?: boolean;
  cvs_s2?: boolean;
  cvs_m?: number;
  chest?: string;
  abdomen?: string;
  abdomen_l?: string;
  abdomen_s?: string;
  abdomen_ast?: string;
  hmf?: string;
  cn?: string;
  cn_i_ii_pupil?: string;
  cn_lr?: string;
  cn_ar?: string;
  cn_i_iii?: string;
  cn_p?: string;
  cn_s?: string;
  cn_c?: string;
  cn_fundus?: boolean;
  cn_fundus_vii?: string;
  cn_fundus_viii?: string;
  cn_fundus_ix?: string;
  motor?: string;
  motor_ul?: string;
  motor_ll?: string;
  motor_bulk_ul?: string;
  motor_bulk_ll?: string;
  motor_tone_ul?: string;
  motor_tone_ll?: string;
  power?: string;
  power_ul?: string;
  power_ll?: string;
  power_rt_p_ul?: string;
  power_rt_d_ul?: string;
  power_rt_p_ll?: string;
  power_rt_d_ll?: string;
  power_lt_p_ul?: string;
  power_lt_d_ul?: string;
  power_lt_p_ll?: string;
  power_lt_d_ll?: string;
  dtr?: string;
  dtr_bj_rt?: string;
  dtr_bj_lt?: string;
  dtr_sj_rt?: string;
  dtr_sj_lt?: string;
  dtr_tj_rt?: string;
  dtr_tj_lt?: string;
  dtr_kj_rt?: string;
  dtr_kj_lt?: string;
  dtr_aj_rt?: string;
  dtr_aj_lt?: string;
  plantar?: string;
  plantar_rt?: string;
  plantar_lt?: string;
  senson?: string;
  j_ps?: string;
  pain_temp?: string;
  romberg?: string;
  gait?: string;
  coordionation?: string;
  neck_rrigidity?: string;
  peripheral_nerve?: string;
  eps?: string;
  tremor_val?: string;
  rigeity_val?: string;
  freezing_val?: string;
  bradykinisia_val?: string;
  postrual_val?: string;
  flexed_val?: string;
  specific_finding?: string;
}
