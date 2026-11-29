import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IInsertUpdateDoctorOPDSheduleEP } from "./ifds_doctor_scheduleWEB";

const ControllerPath: string = `/FDS/fds_doctor_schedule`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;



export const GetDoctorScheduleStatusEP = async (
  appointment_date: string,
  employee_id: number,
  slotTime: string,
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDoctorScheduleStatus?appointment_date=${appointment_date}&employee_id=${employee_id}&slotTime=${slotTime}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};


export const InsertUpdateDoctorOPDSheduleEP = async (
  jsonObj: IInsertUpdateDoctorOPDSheduleEP
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateDoctorOPDShedule`,
      jsonObj
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

