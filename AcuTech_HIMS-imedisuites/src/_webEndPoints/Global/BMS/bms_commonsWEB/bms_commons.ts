// import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath = `/BMS/bms_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValueEP = async (flag_for: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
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
