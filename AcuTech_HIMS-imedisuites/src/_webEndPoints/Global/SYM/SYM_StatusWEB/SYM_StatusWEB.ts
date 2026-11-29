import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_status`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;


// Added By Pradum On 27 Jan 2024
export const GetStatusValueEP = async (status_set_name: string) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetStatusValue?status_set_name=${status_set_name}&installation_id=1&org_id=5`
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


// Added By Pradum On 22 Feb 2024
export const GetMultipleStatusValueEP = async (status_name: string, org_id: number, user_id: number, installation_id: number, status: boolean = true) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMultipleStatusValue?status_set_name=${status_name}&org_id=${org_id}&user_id=${user_id}&installation_id=${installation_id}&status=${status}`
    );
    return { ...res.data };
  } catch (error) {
    return error;
  }
};

