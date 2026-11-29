import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/MSM/msm_request_service_master`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`


export const GetRequestServiceOrgWiseEP = async (provider_type_id: Number ,status: Boolean,location_id:Number,org_id:Number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequestServiceOrgWise?provider_type_id=${provider_type_id}&status=${status}&location_id=${location_id}&org_id=${org_id}`);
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