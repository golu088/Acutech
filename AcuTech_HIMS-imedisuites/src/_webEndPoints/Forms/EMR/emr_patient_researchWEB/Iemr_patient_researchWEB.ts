import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";

export interface IGetPatientSearchForResearchEP {
  ref_billing_header_id: number;
  billing_line_id: number;
  prescription_detail_id: number;
  patient_id: number;
  patient_name: string;
  gender: string;
  age: string;
  ssn: string;
  patient_registration_date: string;
  last_department_id: number;
  doctor_id: number;
  billing_date: string;
  department_name: string;
  patient_source: string;
  total_revisit:number;
  is_visit_charge?:boolean;
  is_selected?:boolean;
  is_last?:number;
  is_disable?:number;
}

export interface IInsertUpdateResearchEP {
  research_json: string;
  status: boolean;
  user_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  org_id: number;
  json_filter: string;
}