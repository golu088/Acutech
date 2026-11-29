import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_payments`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;
export const GetPaymentReturnDetailReportEP = async (

    {
        web_page_url,
        payment_id,
        web_page_id,
        report_code,
        argument_one,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {
        web_page_url?: string,
        payment_id?: number,
        web_page_id?: number,
        report_code?: string,
        argument_one?: string,
        flag?: string,
        user_id?: number,
        status?: boolean,
        org_id?: number,
        installation_id: number,
        json_filter?: string,
        location_id?: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPaymentReturnDetailReport?web_page_url=${web_page_url}&payment_id=${payment_id}&web_page_id=${web_page_id}&report_code=${report_code}&argument_one=${argument_one}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}&location_id=${location_id}`,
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
