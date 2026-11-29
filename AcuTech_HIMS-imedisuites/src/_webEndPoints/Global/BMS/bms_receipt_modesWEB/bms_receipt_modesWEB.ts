import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/BMS/bms_receipt_modes`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetReceiptModesEP = async (
  receipt_mode_id?: number | null,
  receipt_mode_code?: string,
  flag?: string,
  status?: boolean,
  org_id: number = 5,
  installation_id: number = 1,
  json_filter: string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetReceiptModes?receipt_mode_id=${receipt_mode_id}&receipt_mode_code=${receipt_mode_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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
