import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/EMR/emr_eprescriptions`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;
export const GetEPrescriptionPrintEP = async (

  {
    booking_id,
    patient_encounter_id,
    casualty_id = 0,
    emp_id = 0,
    argument_one,
    prescription_detail_id,
    prescription_id,
    web_page_url,
    report_code,
    flag,
    user_id,
    status,
    org_id,
    installation_id,
    json_filter,
    location_id
  }: {
    booking_id: number,
    patient_encounter_id: number,
    casualty_id?: number,
    emp_id?: number,
    argument_one: string,
    prescription_detail_id: number,
    prescription_id: number,
    web_page_url: string,
    report_code: string,
    flag?: string,
    user_id?: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    json_filter?: string,
    location_id: number
  }

) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEPrescriptionPrint?booking_id=${booking_id}&patient_encounter_id=${patient_encounter_id}&casualty_id=${casualty_id}&emp_id=${emp_id}&argument_one=${argument_one}&prescription_detail_id=${prescription_detail_id}&prescription_id=${prescription_id}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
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


export const GetPatientHealthDocumentPrintEP = async (

  {
    patient_id,
    patient_encounter_id,
    argument_one,
    web_page_url,
    report_code,
    flag,
    user_id,
    status,
    org_id,
    installation_id,
    json_filter,
    location_id
  }: {
    patient_id: number,
    patient_encounter_id: number,
    argument_one: string,
    web_page_url: string,
    report_code: string,
    flag?: string,
    user_id?: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    json_filter?: string,
    location_id: number
  }

) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientHealthDocumentPrint?patient_id=${patient_id}&patient_encounter_id=${patient_encounter_id}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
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
