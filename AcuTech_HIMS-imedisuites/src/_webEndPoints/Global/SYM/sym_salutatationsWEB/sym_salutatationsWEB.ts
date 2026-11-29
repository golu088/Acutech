import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_salutatations`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Pradum On 03 Feb 2024
export const GetSalutationsEP = async (
  salutation_type: string,
   status: boolean,
   org_id:number,
    installation_id: number,
     json_filter:  string = ''
  ) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetSalutations?salutation_type=${salutation_type}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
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
