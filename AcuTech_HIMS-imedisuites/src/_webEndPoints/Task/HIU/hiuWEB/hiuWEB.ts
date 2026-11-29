import { AxiosCore, vTaskAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/HIU/hiu`;
const fullPathv1 = `${vTaskAPIPath}/v1${ControllerPath}`;

export const GetPatientNameWithABHAEP = async (
  flag: string,
  abha_address: string,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientNameWithABHA?flag=${flag}&abha_address=${abha_address}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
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
