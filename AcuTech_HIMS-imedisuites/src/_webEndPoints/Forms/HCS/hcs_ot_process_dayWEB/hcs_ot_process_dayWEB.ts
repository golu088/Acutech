import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";




const ControllerPath = `/HCS/hcs_Process_day`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const InsertUpdateOtProcessDayEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateOtProcessDay`, requesty);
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
export const GetOtProcessDayDetailsEP = async (ot_request_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOtProcessDayDetails?ot_request_id=${ot_request_id}`);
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

export const UpdateOtStatusEP = async (Update: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/UpdateOtStatus`, Update);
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