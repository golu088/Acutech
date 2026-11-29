import { AxiosCore, AxiosMaster, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/HCS/hcs_Edischarge_summary';
const fullPathv1=`${vFormsAPIPath}/v1${ControllerPath}`;


// Added By Pradum On 12 Feb 2024
      export const InsertUpdateEdischargeSummaryEP = async (request: any) => {
          try {
            const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateEdischargeSummary`,request);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };

// Added By Pradum On 02 Feb 2024
export const GetEdischargeSetupEP = async (patient_encounter_id:number,department_id:number,
    doctor_id:number,user_id:number,org_id:number,installation_id:number) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetEdischargeSetup?patient_encounter_id=${patient_encounter_id}&department_id=${department_id}&doctor_id=${doctor_id}&status=true&user_id=${user_id}&org_id=${org_id}&installation_id=${installation_id}`);
    try{
      return { ...res.data, data: res.data.data };
    }catch(eRes){
      return { ...res.data}
    }
   
  } catch (error) {
    //  alert(error);
   // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
   return error;
  }
};



// Added By Pradum On 16 Feb 2024
export const GetEdischargeSummaryDetailEP = async (patient_encounter_id:number,org_id:number,installation_id:number) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetEdischargeSummaryDetail?patient_encounter_id=${patient_encounter_id}&status=true&org_id=${org_id}&installation_id=${installation_id}`);
    try{
      return { ...res.data, data: res.data.data };
    }catch(eRes){
      return { ...res.data}
    }
   
  } catch (error) {
    //  alert(error);
   // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
   return error;
  }
};
