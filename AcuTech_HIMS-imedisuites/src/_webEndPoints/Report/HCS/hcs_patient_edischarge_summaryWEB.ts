import { enumHttpData } from "@acutech_utils/appConstants";
import { AxiosCore, vReportAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosError } from "axios";


const ControllerPath: string = `/HCS/hcs_patient_edischarge_summary`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetEdischargePatientHeaderdataEP = async (patient_encounter_id: number) => {

  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEdischargePatientHeaderdata?patient_encounter_id=${patient_encounter_id}`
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

export const GetEdischargeSummaryPrintEP = async ({
  web_page_url,
  patient_encounter_id,
  report_code,
  flag,
  user_id,
  status,
  org_id,
  installation_id,
  is_header
}: {
  web_page_url: string;
  patient_encounter_id: number;
  report_code: string;
  flag?: string;
  user_id: number;
  status: boolean;
  org_id: number;
  installation_id: number;
  is_header?: boolean;
}) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEdischargeSummaryDetailReport?web_page_url=${encodeURIComponent(web_page_url)}&report_code=${report_code}&patient_encounter_id=${patient_encounter_id}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&is_header=${is_header}`,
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
