import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMS/ems_provider_types`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`


export const GetProviderTypesEP = async (status: Boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetProviderTypes?status=${true}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};