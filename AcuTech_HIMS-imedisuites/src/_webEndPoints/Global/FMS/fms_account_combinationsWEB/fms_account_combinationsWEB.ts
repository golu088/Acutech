import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/FMS/fms_account_combinations`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetAccountCombinationsEP = async (flag_for?: string, search_key?: string, status?: boolean, org_id?: number, installation_id?: number) => {

    try {


        const res = await AxiosCore.get(`${fullPathv1}/GetAccountCombinations?flag_for=${flag_for}&search_key=${search_key}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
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