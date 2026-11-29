import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_division`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDivisionsEP = async ( status: boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDivisions?status=${status}`);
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