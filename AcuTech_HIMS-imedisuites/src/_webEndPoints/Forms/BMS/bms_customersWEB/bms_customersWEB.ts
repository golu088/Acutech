import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/BMS/bms_customers`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetSponsorDetailTemplateOneEP = async (
    customer_id?: number,
    customer_location_id?: number,
    flag?: string | null,
    customer_code?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetSponsorDetailTemplateOne?customer_id=${customer_id}&customer_location_id=${customer_location_id}&flag=${flag}&customer_code=${customer_code}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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