import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/HIP/hip`;
const fullPathv1 = `${vAbdmconAPIPath}/v1${ControllerPath}`;
export const GetHipConsentCurrentStatusEP = async (
  from_date: string,
  to_date: string,
  status: string,

  patient_abha_address: string,
  json_filter: string,
  hip_id: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHipConsentCurrentStatus?from_date=${from_date}&to_date=${to_date}&status=${status}&patient_abha_address=${patient_abha_address}&json_filter=${json_filter}&hip_id=${hip_id}`,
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
