import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_billing_combined_report`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetCombinedBillingTokenRegistrationReportEP = async ({
  web_page_url,
  billing_web_page_url,
  token_web_page_url,
  registration_web_page_url,
  patient_id,
  ssn,
  patient_encounter_id,

  billing_header_id,
  web_page_id,
  report_code,
  billing_report_code,
  token_report_code,
  registration_report_code,
  user_id,
  status,
  flag,
  org_id,
  session_id,
  language_id,
  location_id,
  installation_id,
  json_filter,
  is_header,
  argument_one,
  report_flag,
  search_key,
  output_type,
  combo_code,
}: {
  web_page_url: string;
  billing_web_page_url: string;
  token_web_page_url: string;
  registration_web_page_url: string;
  patient_id: number;
  ssn: string;
  patient_encounter_id: number;

  billing_header_id: number;
  web_page_id: number;
  report_code: string;
  billing_report_code: string;
  token_report_code: string;
  registration_report_code: string;
  user_id: number;
  status: boolean;
  flag: string;
  org_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  json_filter: string;
  is_header: boolean;
  argument_one: string;
  report_flag: string;
  search_key: string;
  output_type: string;
  combo_code: string;
}) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCombinedBillingTokenRegistrationReport?web_page_url=${web_page_url}&billing_web_page_url=${billing_web_page_url}&token_web_page_url=${token_web_page_url}&registration_web_page_url=${registration_web_page_url}&patient_id=${patient_id}&ssn=${ssn}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&web_page_id=${web_page_id}&report_code=${report_code}&billing_report_code=${billing_report_code}&token_report_code=${token_report_code}&registration_report_code=${registration_report_code}&user_id=${user_id}&status=${status}&flag=${flag}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&is_header=${is_header}&argument_one=${argument_one}&report_flag=${report_flag}&search_key=${search_key}&output_type=${output_type}&combo_code=${combo_code}`,
      {
        responseType: "blob",
      },
    );
    return await ResponseDataAsync(enumHttpData.OK, res.data);
  } catch (e) {
    const error = e as AxiosError;
    return await ResponseDataAsync(
      error.response?.status as number,
      {},
      error?.response?.data as string,
    );
  }
};
