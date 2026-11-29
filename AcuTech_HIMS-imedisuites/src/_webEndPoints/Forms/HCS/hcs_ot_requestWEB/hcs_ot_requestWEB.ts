import { AxiosCore, vFormsAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_ot_request`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`


export const GetOTDetailsEP = async (ot_request_number: string) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetOTDetails?ot_request_number=${ot_request_number}&status=true&org_id=5&installation_id=1`);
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


export const GetOTListEP = async (status: boolean, org_id: number, installation_id: number, search_key: string | null = '', from_date: string | null = '', to_date: string | null = '', flag: string | null = '') => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetOTLists?status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&from_date=${from_date}&to_date=${to_date}&flag=${flag}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }


  } catch (error) {
    return error;
  }
};


export const InsertUpdateOTRequestEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateOTRequest`, request);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};