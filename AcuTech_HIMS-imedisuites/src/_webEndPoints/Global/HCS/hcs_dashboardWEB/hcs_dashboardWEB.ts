import { format } from "date-fns";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/HCS/hcs_dashboard`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetAdmDashboardStatistics01EP = async (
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
      `${fullPathv1}/GetAdmDashboardStatistics01?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

export const GetBedStatistics01EP = async (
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
      `${fullPathv1}/GetBedStatistics01?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

export const GetPatientAdmissionCountEP = async (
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
      `${fullPathv1}/GetPatientAdmissionCount?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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
export const GetDischargeDashboardEP = async (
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
      `${fullPathv1}/GetDischargeDashboardStatistics01?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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
export const GetDischargeTabularDashboardEP = async (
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
      `${fullPathv1}/GetDischargeDashboardTabular01?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

