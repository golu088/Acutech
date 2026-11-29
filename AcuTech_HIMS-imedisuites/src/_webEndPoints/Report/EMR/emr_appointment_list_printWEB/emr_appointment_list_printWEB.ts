import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/EMR/emr_patient_appointment_list`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;
export const GetBookingDetailOrgWiseReportEP = async (

  {
  appointment_date,
  web_page_url,

  report_code,
  flag,status,
  org_id,
  installation_id,
  is_header
  }: {
    appointment_date:Date
    web_page_url: string,
    report_code: string,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number, is_header: boolean
  }

) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBookingDetailOrgWiseReport?appointment_date=${appointment_date}&web_page_url=${web_page_url}&report_code=${report_code}&flag=${flag}&status=${status}&org_id=${org_id}&is_header=${is_header}&installation_id=${installation_id}`,
      {
        responseType: "blob",
      }
    );
    return await ResponseDataAsync(enumHttpData.OK, res.data);
  } catch (e) {
    const error = e as AxiosError;
    return await ResponseDataAsync(
      error.response?.status as number,
      {},
      error?.response?.data as string
    );
  }
};