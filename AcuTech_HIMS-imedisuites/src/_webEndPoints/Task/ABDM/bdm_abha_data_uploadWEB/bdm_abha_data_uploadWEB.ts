import { AxiosCore, vTaskAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/ABDM/abha_abdm_data_uploader`;
const fullPathv1 = `${vTaskAPIPath}/v1${ControllerPath}`;


export const GetABDMDataUploaderMappingEP = async (
  hi_type: string,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/ABDMDataUploaderMapping?hi_type=${hi_type}&status=${true}&installation_id=${installation_id}&org_id=${org_id}`, );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
