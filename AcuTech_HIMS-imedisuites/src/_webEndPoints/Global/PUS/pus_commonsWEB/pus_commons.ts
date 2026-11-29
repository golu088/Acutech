import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/PUS/pus_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValueEP = async (flag_for: string, status: boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}`);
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

export const GetPaymentModesEP = async (status: boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPaymentModes?status=${status}`);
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