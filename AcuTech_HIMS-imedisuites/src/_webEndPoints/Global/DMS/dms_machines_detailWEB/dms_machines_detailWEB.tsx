import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/DMS/dms_machines_detail`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetEquipmentDetailsEP = async (
  machine_id: number,

  status: boolean,
  org_id: number,
  installation_id: number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEquipmentDetails?machine_id=${machine_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`,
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
