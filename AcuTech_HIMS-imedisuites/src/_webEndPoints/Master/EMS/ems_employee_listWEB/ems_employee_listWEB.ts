import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath=`/EMS/ems_employees`;
const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`
export const GetEmployeeListEP = async (from_date?: Date|string,to_date?: Date|string, search_string?:string,status?:boolean,json_filter:string='') => {
    try {
      const res = await AxiosCore.get(`${fullPathv1}/GetEmployeeList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&json_filter=${json_filter}`);
      try{
        return { ...res.data, data:res.data.data };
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
  