import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IDoctorNameJsonFilter } from "./Ifds_doctorsWEB";


const ControllerPath = `/FDS/fds_doctors`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDoctorsEP = async (doctor_id: number, status: boolean, org_id: number, installation_id: number,
  json_filter: IDoctorNameJsonFilter | string = '') => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDoctorsByOrgLoc?doctor_id=${doctor_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};


export const GetDoctorsByOrgLocEP = async (doctor_id: number, status: boolean, org_id: number, installation_id: number,
  json_filter: JSON | string | { department_ids: string | undefined, flag: string } = '',
) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDoctorsByOrgLoc?doctor_id=${doctor_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

