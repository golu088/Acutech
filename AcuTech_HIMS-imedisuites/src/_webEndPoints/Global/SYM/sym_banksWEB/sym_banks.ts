import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_banks`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Pradum On 03 Feb 2024
export const GetAllBanksEP = async (country_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAllBanks?country_id=${country_id}&status=${status}`);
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
