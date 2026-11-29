import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_banks`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetAllBanksEP = async (country_id: number, status: boolean, org_id: number, installation_id: number, json_filter?: string) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAllBanks?country_id=${country_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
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