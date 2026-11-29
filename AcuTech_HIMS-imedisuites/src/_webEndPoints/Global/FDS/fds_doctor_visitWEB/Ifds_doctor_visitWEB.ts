
export interface IGetDoctorVisitTimeEP {
  doctor_visit_id: number;
  doctor_id: number;
  visit_type: string;
  visit_start_time: string;
  visit_end_time: string;
  description: string;
  advance_booking_allowed: boolean;
  extra_allowed: boolean;
  start_date: string;
  status: boolean;
  department_id: number;
  extra_booking_limit: number;
  count_booking: number;
  booking_limit: number;
  availability_percentage: number;
  appointment_visit_type_id: number;
  appointment_id: number;
  type: string;
  booking_number_prefix: string;
  visit_type_id?:number;
}
