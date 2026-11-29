import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/FDS/fds_patients_statistics`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetPatientVisitWiseStatisticsEP = async (
  from_date: string,
  to_date: string,
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientVisitWiseStatistics?from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
  }
};
