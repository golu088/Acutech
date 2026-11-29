import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_billing_line_reserve`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetPackageBillingReportEP = async ({
    flag,
    billing_header_id,
    package_line_number,
    only_billed,
    json_column_list,
    status,
    org_id,
    installation_id,
    report_code,
    web_page_url,
    include_billing_amount,
    package_cost,
    package_name,
    bill_type
}: {
    flag: string;
    billing_header_id: number;
    package_line_number: number;
    only_billed: boolean;
    json_column_list: string;
    status: boolean;
    org_id: number;
    installation_id: number;
    report_code: string;
    web_page_url: string;
    include_billing_amount: boolean;
    package_cost: number;
    package_name: string;
    bill_type: string;
}) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPackageBillingReport?flag=${flag}&billing_header_id=${billing_header_id}&package_line_number=${package_line_number}&only_billed=${only_billed}&json_column_list=${json_column_list}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&report_code=${report_code}&web_page_url=${web_page_url}&include_billing_amount=${include_billing_amount}&package_cost=${package_cost}&package_name=${package_name}&bill_type=${bill_type}`,
            {
                responseType: "blob",
            }
        );

        return await ResponseDataAsync(
            enumHttpData.OK,
            res.data
        );
    } catch (e) {
        const error = e as AxiosError;

        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};