import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_service_inclusion_exclusions`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Raja Ray On 22 July 2024
export const GetInclusionExclusionsEP = async (
    flag:string,
    provider_type_id:number,
    request_service_id:number,
    status:boolean,
    location_id:number,
    org_id:number,
  ) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetInclusionExclusions?flag=${flag}&provider_type_id=${provider_type_id}&request_service_id=${request_service_id}&status=${status}&location_id=${location_id}&org_id=${org_id}`);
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
