import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_billing_categories`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;


export const GetBillingCategoriesEP = async (
    type: string = '',
    status: boolean = true,
    // user_id: number | null = null,
    // session_id: string = '',
    // language_id: number | null = null,
    // location_id: number | null = null,
    org_id: number = 5,
    installation_id: number = 1,
    json_filter: string = ''
) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingCategories?type=${type}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};