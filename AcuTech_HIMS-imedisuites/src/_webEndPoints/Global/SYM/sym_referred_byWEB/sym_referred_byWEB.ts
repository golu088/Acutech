import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";



const ControllerPath = `/SYM/sym_referred_by`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetReferredByEP = async (referred_by_id:number, referred_type_id:number, referred_type_code:string, flag:string,json_filter:any  | string = '') => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetReferredBy?referred_by_id=${referred_by_id}&referred_type_id=${referred_type_id}&referred_type_code=${referred_type_code}&flag=${flag}&json_filter=${json_filter}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};
