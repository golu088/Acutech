export interface ISaveUpdatePatientreg {
  flag: string;
  json_patientDetails: string;
  json_addressDetails: string;
  json_additionalDetails: string;
  json_documentDetails: string;
  json_charge: string;
  web_page_url: string;
  status: boolean;
  user_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  org_id: number;
  json_filter: string;
}


export interface IGetSpouseDetailsAgainstRegEP {
  patient_id:number,
  sopuse_full_name: string;
  ssn: string;
  gender: string;
  age: string;
  cell_phone: string;
  blood_group?: string;
  occupation?: string;
}
