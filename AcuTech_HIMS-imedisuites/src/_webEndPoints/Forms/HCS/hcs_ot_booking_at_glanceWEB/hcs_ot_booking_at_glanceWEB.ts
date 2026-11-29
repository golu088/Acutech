import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";




const ControllerPath = `/HCS/hcs_ot_uses`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`


export const GetOTBookingDetailsDateWiseEP = async (use_date_from: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOTBookingDetailsDateWise?use_date_from=${use_date_from}`);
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