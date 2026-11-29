import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";

const HIPControllerPath = `/HIP/hip`;
const fullHIPPathv1 = `${vAbdmconAPIPath}/v1${HIPControllerPath}`;

export const SendSMSForPatientLinkEP = async (
  mobile_no: string,
  hip_id: string,
  hip_name: string,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullHIPPathv1}/SendSMSForPatientLink?mobile_no=${mobile_no}&hip_id=${hip_id}&hip_name=${hip_name}`,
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
