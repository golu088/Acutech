import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_customer_items`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCustomerPriceListEP = async (
    price_list_id: number | undefined | null, department_ids: string | undefined, customer_id: number | null,
    customer_location_id: number | null,
    search_string: string | undefined, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCustomerPriceList?price_list_id=${price_list_id}&department_ids=${department_ids}&customer_id=${customer_id}&customer_location_id=${customer_location_id}&search_string=${search_string}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};