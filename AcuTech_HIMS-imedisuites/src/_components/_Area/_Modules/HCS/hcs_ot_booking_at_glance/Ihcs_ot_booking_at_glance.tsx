export interface IPatientDetails {
    Salutation: string;
    full_name: string;
    patient_id: number;
    gender: string;
    Procedure_id: number;
    Procedure_name: string;
    age: string;
    ot_request_id: number;
    request_number: string;
    Surgeon: string;
  }
  export type IPatientList = {
    PatientDetails: IPatientDetails[];
  };
  
  export interface IAtGlance {
    ot_id: number;
    ot_name: string;
    linup: IPatientList[];
    runing: IPatientList[];
    past: IPatientList[];
  }
  