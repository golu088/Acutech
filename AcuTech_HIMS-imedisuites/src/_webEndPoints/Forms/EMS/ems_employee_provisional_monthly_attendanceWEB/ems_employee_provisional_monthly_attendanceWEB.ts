import { IAttenValidationReq } from "@acutech_modules/EMS/ems_employee_provisional_monthly_attendance/Iems_emp_prov_mont_attendance_section";
import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";
import { IInsertUpdateEmployeeProvMonthlyAttEP } from "./Iems_employee_provisional_monthly_attendanceWEB";

const ControllerPath: string = `/EMS/ems_employee_provisional_monthly_attendance`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetEmployeeBiometricDataEP = async (
  i_month:string,
  employee_id:number,
  status_code:string='',
  status:boolean,
  installation_id: number,
  org_id: number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEmployeeBiometricData?i_month=${i_month}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&employee_id=${employee_id ?? 0}&status_code=${status_code ?? ""}`
    );
    return res?.data;
  } catch (error) {
    // return error;
  }
};

export const GetEmpMonthlyAtteValidationEP = async (
  req:IAttenValidationReq,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/GetEmpMonthlyAtteValidation`,req
    );
    return res?.data;
  } catch (error) {
    // return error;
  }
};


export const InsertUpdateEmployeeProvMonthlyAttEP = async (
  json_attendance:IInsertUpdateEmployeeProvMonthlyAttEP,
) => {
  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateEmployeeProvMonthlyAtt`,json_attendance);
    return res.data;
  } catch (error) {
    return { action: 'error', title: 'Something went wrong.' };
  }

};
