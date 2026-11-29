import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ISegmentTabs } from "./hcs_ot_booking_confirmation_form_section";

export interface IDoctorDetails {
  ot_use_team_id: number;
  is_primary: boolean;
  specialization_id: number;
  doctor_id: number;
  doctor_name: string;
  provider_type_id: number;
  department_id: number;
  avtar: string;
  specialization_display_name: string;
}
export interface IConfirmation {
  ot_use_id: number;
  patient_encounter_id: number;
  use_date_from: string;
  use_time_from: string;
  use_time_to: string;
  procedure_department_id: number;
  Procedure_id: number;
  procedure_name: string;
  performing_method_id: number;
  ot_id: number;
  ot_name: string;
  DOC: IDoctorDetails[];
  NUR: IDoctorDetails[];
  ANESTHE: IDoctorDetails[];
}

export interface Ispecialization {
  Name: string;
  provider_type_id: number;
  provider_type_display_name: string;
  code: string;
  specialization_id: number;
  specialization_name: string;
  color: string;
  department_id: number;
}

export interface IconsultationList {
  ot_use_team_id: number;
  primary: boolean;
  specialization_id: number;
  doctor: Doctor;
  doctor_name: string;
  specialization_type_id: number;
  department_id: number;
  ddl_department: number;
}

export interface Doctor {
  Name: string;
  Id: number;
}
export interface IconsultationLists {
  consultationList: IconsultationList[];
}
export interface IPatients {
  patient_id: number;
  patient_encounter_id?: number;
  patient_address_id?: number;
  registration_number?: string;
  patient_name?: string;
  cell_phone?: string;
  gender?: string;
  age?: string;
  salutation_id?: number;
  First_name?: string;
  Middle_name?: string;
  last_name?: string;
  patient_address?: string;
  encounter_type?: string;
  ip_number?: string | null;
  ib_number?: string;
  avtar?: string;
  doctor_name?: string;
  doctor_id?: number;
  department_name?: string;
  admission_number?: string;
  admission_date?: string;
  registration_date?: string;
  bed_number?: string;
  facility_name?: string;
  room_name?: string;
  room_id?: number;
  bed_name?: string;
  floor_number?: string;
  abha_number?: string;
  email?: string;
  patient_relation_type?: string;
  patient_relative_name?: string;
  registration_date_with_time?: string;


}
export interface IRegistrationFormTab {
  tab_ot_confirmation_form_sub_header?: IRegistrationFormTabDetails;
  tba_ot_schedule?: IRegistrationFormTabDetails;
  tba_ot_surgeon?: IRegistrationFormTabDetails;
  tba_anesthesia?: IRegistrationFormTabDetails;
  tba_ot_assistant?: IRegistrationFormTabDetails;
}
export type IRegistrationFormTabDetails = {
  columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;

export interface IEPrescriptionColumnDetails {
  tab_employee_details: ISegmentColumnValue;
  txt_emp_code: ISegmentColumnValue;
}

interface CheckList {
  id: number;
  Name: string;
}

interface AutoCompleteProcedure {
  item_id: number;
  item_name: string;
}

interface Item {
  item_id: number;
  item_name: string;
}

export interface Ischedule {
  patient_id: number;
  patient_encounter_id: number;
  billing_header_id: number;
  operation_descriptions: string;
  org_id: number;
  ot_use_description: string;
  installation_id: number;
  user_id: number;
  ot_use_id: number | null;
  ot_request_id: number;
  approval_flag: string;
  checkLists?: CheckList[];
  add_point?: string;
  auto_complete_procedure_name?: AutoCompleteProcedure;
  Procedure_department?: number;
  performing_method?: number;
  ot_ddl?: number;
  dt_expected_date?: string;
  dt_expected_end?: string;
  expected_start_time?: string;
  expected_end_time?: string;
  item_id?: Item;
}

// export interface Ischedule {
//   data: Data;
// }
interface IDepartment {
  provider_type_id: number;
  specialization_type: string;
  code: string;
  specialization_id: number;
  specialization_name: string;
}

interface IDoctor {
  Id: number;
  Name: string;
  specialization_name: string;
}

export interface IConsultation {
  ddl_department: IDepartment;
  doctor: IDoctor;
  primary: boolean;
}
interface IAssistantEntry {
  ddl_department: IDepartment;
  assistant: IDoctor;
  primary: boolean;
  provider_type_id: number;
  department_id: number;
  ot_use_team_id: number;
  avtar: string;
}
interface IAnesthesiaEntry {
  ddl_department: IDepartment;
  doctor: IDoctor;
  primary: boolean;
  provider_type_id: number;
  department_id?: number | null;
  ot_use_team_id: number;
  avtar: string;
}
export interface IAnesthesiaDetails {
  AnesthesiaList: IAnesthesiaEntry[];
}

export interface IAssistantDetails {
  assistantList: IAssistantEntry[];
  department_id?: number;
}

export interface ISurgeonDetails {
  consultationList: IConsultation[];
}
export interface IData {
  data: Ischedule;
}
