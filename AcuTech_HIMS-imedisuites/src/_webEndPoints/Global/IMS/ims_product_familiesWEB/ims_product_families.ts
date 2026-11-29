import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/IMS/ims_product_families`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Pradum On 03 Feb 2024
export const GetProductFamiliesPurchasableItemsEP = async (status: boolean, org_id: number, installation_id: Number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetProductFamiliesPurchasableItems?status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetProductFamiliesItemsEP = async (flag_for: string, json_filter: string, status: boolean, org_id: number, installation_id: Number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetProductFamiliesItems?flag_for=${flag_for}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};