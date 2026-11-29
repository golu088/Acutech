import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/FMS/fms_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValueEP = async (flag_for: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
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