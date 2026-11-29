import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_daily_cash_collection`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetDailyCashCollectionReceiptModeWiseEP = async (
  user: string,
  pay_for: string,

  payment_mode: string,
  from_date: string,
  to_date: string,
  flag: string,

  bill_type: string,

  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDailyCashCollectionReceiptModeWise?user=${user}&pay_for=${pay_for}&payment_mode=${payment_mode}&from_date=${from_date}&to_date=${to_date}&flag=${flag}&bill_type=${bill_type}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};
export const GetDailyCashCollectionReceiptReturnEP = async (
  user: string,
  pay_for: string,

  payment_mode: string,
  from_date: string,
  to_date: string,
  flag: string,

  bill_type: string,

  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDailyCashCollectionReceiptReturn?user=${user}&pay_for=${pay_for}&payment_mode=${payment_mode}&from_date=${from_date}&to_date=${to_date}&flag=${flag}&bill_type=${bill_type}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};
export const GetDailyCashCollectionReturnEP = async (
  user: string,
  pay_for: string,

  payment_mode: string,
  from_date: string,
  to_date: string,
  flag: string,

  bill_type: string,

  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDailyCashCollectionReturn?user=${user}&pay_for=${pay_for}&payment_mode=${payment_mode}&from_date=${from_date}&to_date=${to_date}&flag=${flag}&bill_type=${bill_type}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};
