import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";




const ControllerPath = `/HCS/hcs_ot_uses`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const InsertUpdateConfirmationEP = async (requesty: any) => {
  try {

    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateOTBookingConfirmation`, requesty);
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
export const GetOtConfirmationDetailsEP = async (ot_request_id: Number) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetOTConfirmationDetails?ot_request_id=${ot_request_id}`);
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








