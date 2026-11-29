import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/EMS/ems_employee_service_booking_report`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetOPDTicketDetailReportEP = async ({
    web_page_url,
    billing_header_id,
    report_code,
    flag,
    status,
    org_id,
    installation_id,
    patient_encounter_id,
    patient_id
}: {
    web_page_url: string,
    billing_header_id: number,
    report_code: string,
    flag?: string,
    status: boolean,
    org_id: number,
    installation_id: number,
    patient_encounter_id: number,
    patient_id: number
}) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetOPDTicketDetailReport?web_page_url=${web_page_url}&billing_header_id=${billing_header_id}&report_code=${report_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&patient_encounter_id=${patient_encounter_id}&patient_id=${patient_id}`,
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