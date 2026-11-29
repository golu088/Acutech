import { format } from "date-fns";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/BMS/bms_dashboard`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const getDashboardOPDBillDetailEP = async (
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
      `${fullPathv1}/getDashboardOPDBillDetail?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

export const getDashboardDuesDetailEP = async (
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
      `${fullPathv1}/getDashboardDuesDetail?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

export const getCollectionDetailEP = async (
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
      `${fullPathv1}/getCollectionDetail?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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
