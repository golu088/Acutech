import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath=`/HCS/hcs_commons`;
const fullPathv1=`${vGlobalAPIPath}/v1${ControllerPath}`

export const GetCommonValueEP = async (flag_for: string,user_id:Number) => {
    try {
      const res = await AxiosCore.get(`${fullPathv1}/GetCommonValue?flag_for=${flag_for}&?user_id=${user_id}`);
      try{
        return { ...res.data, data: res.data.data };
      }catch(eRes){
        return { ...res.data}
      }
     
    //  return await ResponseDataAsync(enumHttpData.OK, res.data);
  
    } catch (error) {
      //  alert(error);
     // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
     return error;
    }
  };