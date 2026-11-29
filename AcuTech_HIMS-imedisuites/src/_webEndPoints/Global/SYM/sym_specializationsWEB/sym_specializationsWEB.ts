import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath=`/SYM/sym_specializations`;
const fullPathv1=`${vGlobalAPIPath}/v1${ControllerPath}`

export const GetOTspecializationsEP = async (flag_for: string,specialization_type_code:string) => {
      try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSpecializations?flag_for=${flag_for}&specialization_type_code=${specialization_type_code}`);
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

    export const GetSpecializationTypeEP = async (statu:boolean) => {
      try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSpecializationType?status=${statu}`);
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