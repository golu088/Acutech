import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_cities`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Pradum On 03 Feb 2024
export const GetCitiesEP = async (districtsId: number, stateId: number, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCities?district_id=${districtsId}&state_id=${stateId}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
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
