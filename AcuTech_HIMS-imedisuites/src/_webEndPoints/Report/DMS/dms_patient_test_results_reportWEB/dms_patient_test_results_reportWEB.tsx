import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/DMS/dms_patient_test_results_report`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;
export const GetPatientTestResultLineReportEP = async ({
  web_page_url,
  patient_test_result_id,
  web_page_id,
  billing_header_id,
  billing_line_id,
  report_code,
  argument_one,
  flag,
  user_id,
  status,
  org_id,
  installation_id,
  json_filter,
  location_id,
  IsPageBreakRequired,
  temp_bill_no,
  testCategoryName,
}: {
  web_page_url?: string;
  patient_test_result_id?: number;
  web_page_id?: number;
  billing_header_id?: number;
  billing_line_id?: string;
  report_code?: string;
  argument_one?: string;
  flag?: string;
  user_id?: number;
  status?: boolean;
  org_id?: number;
  installation_id: number;
  json_filter?: string;
  location_id?: number;
  IsPageBreakRequired?: boolean;
  temp_bill_no?: string;
  testCategoryName?: string;
}) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientTestResultLineReport?web_page_url=${web_page_url}&patient_test_result_id=${patient_test_result_id}&web_page_id=${web_page_id}&billing_header_id=${billing_header_id}&billing_line_id=${billing_line_id}&report_code=${report_code}&argument_one=${argument_one}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}&location_id=${location_id}&IsPageBreakRequired=${IsPageBreakRequired}&temp_bill_no=${temp_bill_no}&testCategoryName=${testCategoryName}`,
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
