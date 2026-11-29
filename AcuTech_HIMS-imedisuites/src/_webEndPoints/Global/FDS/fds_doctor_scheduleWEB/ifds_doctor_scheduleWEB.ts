
export interface IGetDoctorScheduleStatusEP {
    doctor_id: number;
    doctor_opd_schedule_id: object;
    appointment_date: Date;
    opd_status: string;
    doctor_name: string;
    visit_time: string;
    doctor_visit_id?:number;
    employee_id?:number;
  }


  
export interface IInsertUpdateDoctorOPDSheduleEP {
    json_schedule_details?: string;
    status?: boolean;
    user_id?: number;
    session_id?: string;
    language_id?: number;
    location_id?: number;
    installation_id?: number;
    org_id?: number;
    json_filter?: string;
  }
  
  