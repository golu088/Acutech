import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IPhoneInput } from "@acutech_lib/PhoneInputRF";

export interface IRegistrationFormTab {
  tab_employee_master_form_sub_header?: IRegistrationFormTabDetails;
  tab_addresses?: IRegistrationFormTabDetails;
  tab_assignments?: IRegistrationFormTabDetails;
  tab_bank_info?: IRegistrationFormTabDetails;

  tab_degrees_Info?: IRegistrationFormTabDetails;
  tab_dependent_details?: IRegistrationFormTabDetails;
  tab_service_and_specialization?: IRegistrationFormTabDetails;
  tab_employee_and_dependent?: IRegistrationFormTabDetails;
  tab_employee_details?: IRegistrationFormTabDetails;
  tab_employment_details?: IRegistrationFormTabDetails;
  tab_ids_contact_info?: IRegistrationFormTabDetails;

  tab_personal_info?: IRegistrationFormTabDetails;

  tab_previous_job_info?: IRegistrationFormTabDetails;
  tab_report_to?: IRegistrationFormTabDetails;
}

export type IRegistrationFormTabDetails = {
  columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;

export interface IEPrescriptionColumnDetails {
  tab_employee_details: ISegmentColumnValue;
  txt_emp_code: ISegmentColumnValue;
  ddl_employee_type_id: ISegmentColumnValue;
  ddl_employment_status: ISegmentColumnValue;
  ddl_Saluation: ISegmentColumnValue;
  txt_first_name: ISegmentColumnValue;
  txt_middle_name: ISegmentColumnValue;
  tab_service_and_specialization: ISegmentColumnValue;

  txt_last_name: ISegmentColumnValue;
  ddl_gende: ISegmentColumnValue;
  dt_age_dob: ISegmentColumnValue;
  txt_mobile: ISegmentColumnValue;
  txt_email: ISegmentColumnValue;
  tab_employment_details: ISegmentColumnValue;
  dt_joining_date: ISegmentColumnValue;
  ddl_employment_type: ISegmentColumnValue;
  ddl_department: ISegmentColumnValue;
  ddl_designation_name: ISegmentColumnValue;
  tab_employee_and_dependent: ISegmentColumnValue;
  lbl_personal_info: ISegmentColumnValue;
  lbl_dependent_details: ISegmentColumnValue;
  lbl_ids_contact_info: ISegmentColumnValue;
  lbl_assignments: ISegmentColumnValue;
  lbl_addresses: ISegmentColumnValue;
  lbl_report_to: ISegmentColumnValue;
  lbl_previous_job_info: ISegmentColumnValue;
  lbl_bank_info: ISegmentColumnValue;
  lbl_degrees_info: ISegmentColumnValue;
  tab_personal_info: ISegmentColumnValue;
  ddl_disability: ISegmentColumnValue;
  ddl_religion: ISegmentColumnValue;
  ddl_primary_language: ISegmentColumnValue;
  ddl_secondary_language: ISegmentColumnValue;
  ddl_nationality: ISegmentColumnValue;
  txt_spouse_name: ISegmentColumnValue;
  txt_father_name: ISegmentColumnValue;
  txt_grand_father_name: ISegmentColumnValue;
  txt_emerg_contact_name: ISegmentColumnValue;
  txt_emerg_contact_number: ISegmentColumnValue;
  ddl_marital_status: ISegmentColumnValue;
  ddl_employment_status_type_id: ISegmentColumnValue;

  txt_exp_summary: ISegmentColumnValue;
  tab_dependent_details: ISegmentColumnValue;
  ddl_saluation: ISegmentColumnValue;
  txt_first_name1: ISegmentColumnValue;
  txt_middle_name1: ISegmentColumnValue;
  txt_last_name1: ISegmentColumnValue;
  ddl_gender: ISegmentColumnValue;
  ddl_emp_relation: ISegmentColumnValue;
  atc_specialization: ISegmentColumnValue;
  atc_Inclusions: ISegmentColumnValue;
  atc_exclusion: ISegmentColumnValue;
  dt_age_dob1: ISegmentColumnValue;
  ddl_blood_group: ISegmentColumnValue;
  ddl_occupation: ISegmentColumnValue;
  txt_phone_number1: ISegmentColumnValue;
  tab_ids_contact_info: ISegmentColumnValue;
  txt_pan_number: ISegmentColumnValue;
  txt_dl_number: ISegmentColumnValue;
  ddl_dl_issue_country_id: ISegmentColumnValue;
  ddl_dl_issued_by: ISegmentColumnValue;
  dt_dl_expiry_date: ISegmentColumnValue;
  txt_passport_number: ISegmentColumnValue;
  dt_passport_expiry_date: ISegmentColumnValue;
  txt_other_id_number: ISegmentColumnValue;
  txt_other_id_name: ISegmentColumnValue;
  txt_voter_id: ISegmentColumnValue;
  txt_work_phone: ISegmentColumnValue;
  txt_home_phone: ISegmentColumnValue;
  txt_emails: ISegmentColumnValue;
  txt_phone_number: ISegmentColumnValue;
  tab_addresses: ISegmentColumnValue;
  ddl_address_type: ISegmentColumnValue;
  ddl_address_country_id: ISegmentColumnValue;
  ddl_lbl_state: ISegmentColumnValue;
  ddl_district: ISegmentColumnValue;
  txt_pin_number: ISegmentColumnValue;
  txt_city: ISegmentColumnValue;
  txt_address_line1: ISegmentColumnValue;
  txt_address_line2: ISegmentColumnValue;
  btn_address_button: ISegmentColumnValue;
  tab_assignments: ISegmentColumnValue;
  txt_job_title: ISegmentColumnValue;
  ddl_organization_name: ISegmentColumnValue;
  ddl_location_name: ISegmentColumnValue;
  ddl_department1: ISegmentColumnValue;
  ddl_division: ISegmentColumnValue;
  ddl_taxation_state: ISegmentColumnValue;
  txt_taxation_city: ISegmentColumnValue;
  txt_task_assignment: ISegmentColumnValue;
  dt_resignation_date: ISegmentColumnValue;
  txt_reg_reason: ISegmentColumnValue;
  dt_date_of_death: ISegmentColumnValue;
  ddl_timesheet_type: ISegmentColumnValue;
  ddl_exempted_employee: ISegmentColumnValue;
  ddl_salary_pay_group: ISegmentColumnValue;
  ddl_mode: ISegmentColumnValue;
  tab_report_to: ISegmentColumnValue;
  ddl_report_to: ISegmentColumnValue;
  txt_report_tier: ISegmentColumnValue;
  swt_status: ISegmentColumnValue;
  btn_report_button: ISegmentColumnValue;
  tab_previous_job_info: ISegmentColumnValue;
  txt_company_name: ISegmentColumnValue;
  txt_job_titles: ISegmentColumnValue;
  dt_joining_dates: ISegmentColumnValue;
  dt_leaving_date: ISegmentColumnValue;
  txt_job_response: ISegmentColumnValue;
  txt_reason_for_leaving: ISegmentColumnValue;
  ddl_state: ISegmentColumnValue;
  ddl_districts: ISegmentColumnValue;
  txt_pin: ISegmentColumnValue;
  txt_citys: ISegmentColumnValue;
  txt_work_detail: ISegmentColumnValue;
  txt_job_address_line1: ISegmentColumnValue;
  txt_job_address_line2: ISegmentColumnValue;
  btn_job_button: ISegmentColumnValue;
  ddl_p_job_country_id: ISegmentColumnValue;
  tab_bank_info: ISegmentColumnValue;
  txt_bank_name: ISegmentColumnValue;
  txt_branch_name: ISegmentColumnValue;
  txt_ifsc_code: ISegmentColumnValue;
  txt_account_name: ISegmentColumnValue;
  txt_account_number: ISegmentColumnValue;
  txt_bank_routing: ISegmentColumnValue;
  txt_bank_address_line1: ISegmentColumnValue;
  txt_bank_address_line2: ISegmentColumnValue;
  btn_bank_button: ISegmentColumnValue;
  tab_degrees_Info: ISegmentColumnValue;
  at_degrees: ISegmentColumnValue;
}
export interface IDefaultValue {
  ddl_disability: string;
  ddl_religion_id: number | null;
  ddl_primary_language_id: number | null;
  ddl_secondary_language_id: number | null;
  ddl_nationality_id: number | null;
  ddl_spouse_salutation_id: number;
  txt_spouse_name: string | undefined;
  ddl_father_salutation_id: number;
  txt_father_name: string | undefined;
  ddl_grandfather_salutation_id: number;
  txt_grandfather_name: string;
  txt_emer_contact_name: string | undefined;
  ddl_emer_contact_salutation_id: number;
  txt_emer_number: IPhoneInput;
  txt_exp_summary: string | undefined;
  ddl_father_salution_id: number;
  ddl_grand_father_salution_id: number;
  ddl_marital_status: string;
}
export interface ITab {
  employee_dependent_id: number;
  txt_relation_code: string;
  txt_first_name: string;

  employee_previous_job: any[];
  employee_bank_details: any[];

  addressList: any[];
  employee_report_to: any[];
  personalinfo: [];
  emp_dependent_ref_id: string;
}
interface IQuickCodeValue {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
}

export interface IEmployee {
  employee_id: number;
  employee_dependent_id: number;
  txt_emp_code: string;
  ddl_salutation_id: number;
  txt_first_name: string;
  txt_middle_name: string;
  txt_last_name: string;
  ddl_gender: number;
  dt_date_of_birth: string;
  txt_cell_phone: IPhoneInput;
  txt_email: string;
  ddl_timesheet_type: string;
  ddl_taxation_city_id: number;
  ddl_taxation_district_id: number;
  ddl_exempted_employee: string;
  ddl_disability: string;
  ddl_spouse_salutation_id: number;
  ddl_father_salutation_id: number;
  specialization_type_id: number;
  ddl_emer_contact_salutation_id: number;
  txt_emer_number: IPhoneInput;
  ddl_grandfather_salutation_id: number;
  dt_date_of_joining: string | null;
  ddl_department_id: number | null;
  ddl_designation_id: number | null;
  ddl_blood_group: string;
  swt_register_as_patient: boolean;
  ddl_occupation_id: number | null;
  ddl_religion_id: number | null;
  ddl_primary_language_id: number | null;
  ddl_secondary_language_id: number | null;
  ddl_nationality_id: number | null;
  txt_spouse_name: string | null;
  txt_father_name: string | null;
  txt_grandfather_name: string | null;
  ddl_marital_status: string;
  txt_emer_contact_name: string | null;
  txt_exp_summary: string | null;
  txt_pan_number: string | null;
  txt_dl_number: string | null;
  ddl_dl_issue_country_id: number;
  ddl_dl_issue_state_id: number;
  dt_dl_expiry_date: string;
  txt_passport_number: string;
  dt_passport_expiry_date: string;
  txt_other_id_number: string;
  txt_voter_id_number: string;
  txt_work_phone_number: IPhoneInput;
  txt_home_phone_number: IPhoneInput;
  txt_alternate_email: string;
  txt_job_title: string | null;
  ddl_organisation_id: number;
  ddl_location_id: number;
  ddl_assignment_department_id: number;
  ddl_division_id: number;
  ddl_taxation_state_id: number;
  txt_task_assignment_detail: string;
  dt_resignation_date: string;
  txt_resignation_reason: string | null;
  dt_date_of_death: string;
  ddl_salary_pay_group_id: number;
  ddl_salary_payment_mode_id: number;
  ddl_city_id: number;
  ddl_country_id: number;
  txt_relation_code: string;
  employee_degree_info: EmployeeDegreeInfo[];
  employee_report_to: EmployeeReportTo[];
  employee_previous_job: EmployeePreviousJob[];
  employee_address_list: EmployeeAddressList[];
  experiences: Experience[];
  employee_bank_details: EmployeeBankDetails[];
}

interface EmployeeDegreeInfo {
  // Add properties for EmployeeDegreeInfo here
}

interface EmployeeReportTo {
  // Add properties for EmployeeReportTo here
}

interface EmployeePreviousJob {
  // Add properties for EmployeePreviousJob here
}

interface EmployeeAddressList {
  // Add properties for EmployeeAddressList here
}

interface Experience {
  // Add properties for Experience here
}

interface EmployeeBankDetails {
  // Add properties for EmployeeBankDetails here
}

export interface IProviderType {
  provider_type_id: number;
  provider_type_name: string;
}
export interface IDInfodefaultValue {
  txt_pan_number: string;
  txt_dl_number: string;
  ddl_dl_issue_state_id: number;
  dt_dl_expiry_date: Date | null;
  txt_passport_number: string;
  dt_passport_expiry_date: Date | null;
  txt_other_id_number: string;
  txt_other_id_name: string;
  txt_voter_id_number: string;

  txt_work_phone_number: IPhoneInput;
  txt_home_phone_number: IPhoneInput;
  txt_alternate_email: string;
  txt_phone_number: string;
  ddl_dl_issue_country_id: number;
  emp_dependent_ref_id: string;
}

export interface IpersonalDefaultValue {
  ddl_disability: string;
  ddl_religion_id: number | null;
  ddl_primary_language_id: number | null;
  ddl_secondary_language_id: number | null;
  ddl_nationality_id: number | null;
  ddl_spouse_salutation_id: number;
  txt_spouse_name: string | undefined;
  ddl_father_salutation_id: number;
  txt_father_name: string | undefined;
  ddl_grandfather_salutation_id: number;
  txt_grandfather_name: string;
  txt_emer_contact_name: string | undefined;
  ddl_emer_contact_salutation_id: number;
  txt_emer_number: IPhoneInput;
  txt_exp_summary: string | undefined;
  ddl_father_salution_id: number;
  ddl_grand_father_salution_id: number;
  ddl_marital_status: string;
  emp_dependent_ref_id: string;
}
export interface IsegmentDisable {
  isDisable: boolean;
  isCancel: boolean;
  isEditing: boolean;
}
