import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValueEP = async (flag_for: string, status: boolean, org_id: number, installation_id: number, json_filter: string = '') => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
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


export const GetTooltipByBillLineIdEP = async (billing_line_id: number, flag: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetTooltipByBillLineId?billing_line_id=${billing_line_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};