import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMS/ems_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValuesEP = async (flag_for: string, status: boolean,  json_filter?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}&json_filter=${json_filter}`);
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