import { format } from "date-fns";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/FDS/fds_dashboard`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetDashboardStatistics01EP = async (
  fromDate: Date = new Date(),
  toDate: Date = new Date(),
  flag: string = "",
  status: boolean = false,
  location_id: number = 0,
  org_id: number = 0,
  installation_id: number = 0
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDashboardStatistics01?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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
